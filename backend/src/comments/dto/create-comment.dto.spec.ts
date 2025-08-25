import { validate } from 'class-validator';
import { plainToClass } from 'class-transformer';
import { CreateCommentDto } from './create-comment.dto';

describe('CreateCommentDto', () => {
  let dto: CreateCommentDto;

  beforeEach(() => {
    dto = new CreateCommentDto();
  });

  describe('content validation', () => {
    it('should pass with valid content', async () => {
      const transformedDto = plainToClass(CreateCommentDto, { content: 'This is a great build!' });
      
      const errors = await validate(transformedDto);
      expect(errors).toHaveLength(0);
    });

    it('should fail with empty content', async () => {
      const transformedDto = plainToClass(CreateCommentDto, { content: '' });
      
      const errors = await validate(transformedDto);
      expect(errors).toHaveLength(1);
      expect(errors[0].constraints).toHaveProperty('isNotEmpty');
    });

    it('should fail with whitespace only content', async () => {
      const transformedDto = plainToClass(CreateCommentDto, { content: '   ' });
      
      const errors = await validate(transformedDto);
      expect(errors).toHaveLength(1);
      expect(errors[0].constraints).toHaveProperty('isNotEmpty');
    });

    it('should fail with content exceeding 150 characters', async () => {
      const transformedDto = plainToClass(CreateCommentDto, { content: 'a'.repeat(151) });
      
      const errors = await validate(transformedDto);
      expect(errors).toHaveLength(1);
      expect(errors[0].constraints).toHaveProperty('maxLength');
      expect(errors[0].constraints?.maxLength).toBe('Comment cannot exceed 150 characters');
    });

    it('should pass with content at 150 character limit', async () => {
      const transformedDto = plainToClass(CreateCommentDto, { content: 'a'.repeat(150) });
      
      const errors = await validate(transformedDto);
      expect(errors).toHaveLength(0);
    });

    it('should fail with non-string content', async () => {
      const transformedDto = plainToClass(CreateCommentDto, { content: 123 as any });
      
      const errors = await validate(transformedDto);
      expect(errors).toHaveLength(1);
      expect(errors[0].constraints).toHaveProperty('isString');
    });

    it('should fail with null content', async () => {
      const transformedDto = plainToClass(CreateCommentDto, { content: null as any });
      
      const errors = await validate(transformedDto);
      expect(errors).toHaveLength(1);
      expect(errors[0].constraints).toHaveProperty('isString');
    });

    it('should fail with undefined content', async () => {
      const transformedDto = plainToClass(CreateCommentDto, { content: undefined as any });
      
      const errors = await validate(transformedDto);
      expect(errors).toHaveLength(1);
      expect(errors[0].constraints).toHaveProperty('isString');
    });

    it('should pass with unicode characters', async () => {
      const transformedDto = plainToClass(CreateCommentDto, { content: 'Great build! 👌 Nice switches 🔥' });
      
      const errors = await validate(transformedDto);
      expect(errors).toHaveLength(0);
    });

    it('should pass with special characters', async () => {
      const transformedDto = plainToClass(CreateCommentDto, { content: 'Love the RGB! @user #mechanical #custom' });
      
      const errors = await validate(transformedDto);
      expect(errors).toHaveLength(0);
    });

    it('should pass with newlines', async () => {
      const transformedDto = plainToClass(CreateCommentDto, { content: 'Great build!\nLove the keycaps!' });
      
      const errors = await validate(transformedDto);
      expect(errors).toHaveLength(0);
    });
  });
});