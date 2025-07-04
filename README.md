# BuildBoard - Mechanical Keyboard Build Companion App

BuildBoard is a React Native mobile application designed for mechanical keyboard enthusiasts to document, showcase, and share their keyboard builds with the community.

## 🎯 MVP Features

### 1. Build Log System
- **Structured Documentation**: Dedicated fields for each core component (Case, PCB, Plate, Switches, Keycaps)
- **Searchable Dropdowns**: Pre-populated lists of common parts with search functionality
- **Photo Management**: Upload and manage multiple high-resolution photos per build
- **Notes & Modifications**: Detailed notes section for documenting customizations, lubing, filming, etc.

### 2. Collection Gallery ("My Keebs")
- **Visual Portfolio**: Grid-based gallery showcasing all builds with photos
- **Build Information**: Quick view of key specifications (case, switches, keycaps)
- **Professional Layout**: Clean, modern design with proper spacing and shadows
- **Empty State**: Encouraging onboarding for new users

### 3. Share to Reddit Integration
- **Automated Formatting**: Generates perfectly formatted Reddit posts with markdown tables
- **Professional Presentation**: Clean component specifications with proper formatting
- **Viral Marketing**: Built-in app attribution in every shared post
- **Copy Functionality**: Easy copying of title, content, or full post

## 🚀 User Journey

1. **Complete a Build**: User finishes building their mechanical keyboard
2. **Document in BuildBoard**: 
   - Open app and tap "Add New Build"
   - Select components from searchable dropdowns
   - Add photos of the finished build
   - Include notes about modifications (lubing, filming, etc.)
3. **Share to Community**: 
   - Tap "Share to Reddit" from build details
   - Copy the formatted post content
   - Paste to r/MechanicalKeyboards
   - Engage with the community

## 🛠 Technical Implementation

### Architecture
- **Framework**: React Native with Expo
- **Navigation**: React Navigation v6 (Stack + Tab Navigator)
- **State Management**: React Context API
- **Platform**: Cross-platform (iOS/Android/Web)

### Key Components
- **BuildLogContext**: Central state management for build data
- **SearchableDropdown**: Reusable component with search functionality
- **PhotoSection**: Photo management with add/remove capabilities
- **RedditFormatter**: Utility for generating formatted Reddit posts

### Data Structure
```javascript
{
  id: string,
  title: string,
  case: string,
  pcb: string,
  plate: string,
  switches: string,
  keycaps: string,
  notes: string,
  photos: array,
  createdAt: string
}
```

## 📱 Screens

### Builds Tab
- **BuildLogListScreen**: Overview of all builds with specifications
- **BuildLogDetailScreen**: Detailed view with photos and full specs
- **BuildLogEditScreen**: Add/edit build with searchable dropdowns

### Gallery Tab
- **GalleryScreen**: Visual grid of all builds with photos
- **BuildLogDetailScreen**: Same detailed view accessible from gallery

### Shared Screens
- **ShareToRedditScreen**: Reddit post formatting and copying

## 🎨 Design System

### Colors
- Primary: `#007AFF` (iOS Blue)
- Background: `#f8f9fa` (Light Gray)
- Text: `#333` (Dark Gray)
- Secondary Text: `#666` (Medium Gray)

### Typography
- Headers: 24-28px, Bold
- Body: 14-16px, Regular
- Captions: 12-14px, Regular

### Components
- Cards with subtle shadows
- Rounded corners (8-12px)
- Consistent spacing (8px grid)
- Professional button styling

## 🔧 Development

### Setup
```bash
npm install
npm start
```

### Dependencies
- React Navigation (Stack + Bottom Tabs)
- Expo SDK
- React Native core components

### File Structure
```
src/
├── components/          # Reusable UI components
├── constants/          # Component lists and constants
├── context/           # State management
├── navigation/        # Navigation configuration
├── screens/           # Main app screens
└── utils/            # Utility functions
```

## 🚀 Future Enhancements Ideas

### Phase 2 Features
- **Camera Integration**: Direct photo capture within the app
- **Cloud Storage**: Sync builds across devices
- **Community Features**: Public build sharing and discovery
- **Advanced Analytics**: Build statistics and trends

### Phase 3 Features
- **Social Features**: Follow other builders, like/favorite builds
- **Marketplace Integration**: Link to purchase components
- **Sound Test Integration**: Audio recording and sharing
- **Advanced Search**: Filter builds by components, date, etc.

## 📄 License

This project is private and proprietary.

---

**BuildBoard** - The mechanical keyboard build companion app that makes documenting and sharing your builds effortless. 