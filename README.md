# Fleet PR Dashboard

A desktop application for monitoring GitHub Pull Requests in the proto-fleet repository.

## Features

- **Real-time PR monitoring** - Displays up to 100 most recent PRs from btc-mining/proto-fleet
- **Color-coded status labels** - Green for Open, Red for Closed, Purple for Merged
- **Percentage statistics** - Shows breakdown of PR statuses
- **Advanced filtering** - Filter by author, title, or status
- **Auto-refresh** - Updates every 15 minutes automatically
- **Manual refresh** - Click refresh button anytime
- **Token management** - Secure GitHub token storage with expiration tracking
- **Native desktop experience** - Built with Electron for macOS

## Installation

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Setup
1. Navigate to the app directory:
   ```bash
   cd /Users/hmoses/fleet-pr-dashboard-app
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the app in development mode:
   ```bash
   npm start
   ```

### Building for Distribution
To build the app for distribution:
```bash
npm run dist
```

This will create a `.app` file in the `dist` folder that can be distributed and installed.

## Usage

1. **Launch the app** - Double-click the app or run `npm start`
2. **Enter GitHub token** - Input your GitHub personal access token
3. **View PRs** - The dashboard will automatically load and display PRs
4. **Filter results** - Use the filter inputs to narrow down PRs
5. **Monitor statistics** - View the percentage breakdown of PR statuses

## GitHub Token Setup

1. Go to GitHub Settings > Developer settings > Personal access tokens
2. Generate a new token with `repo` scope
3. Copy the token and paste it into the app

## Keyboard Shortcuts

- `Cmd+R` - Reload the app
- `Cmd+Shift+R` - Force reload (ignores cache)
- `F12` - Toggle Developer Tools
- `Cmd+0` - Reset zoom to actual size
- `Cmd++` - Zoom in
- `Cmd+-` - Zoom out
- `F11` - Toggle fullscreen
- `Cmd+Q` - Quit the app

## Technical Details

- **Framework**: Electron
- **Repository**: btc-mining/proto-fleet
- **API**: GitHub REST API v3
- **Refresh Rate**: 15 minutes
- **Max PRs**: 100 (GitHub API limit)

## Development

### Project Structure
```
proto-fleet-pr-dashboard/
├── main.js           # Electron main process
├── renderer.js       # Frontend logic and API calls
├── index.html        # Main UI layout
├── styles.css        # Proto-branded styling
├── package.json      # Dependencies and scripts
└── README.md         # Documentation
```

### Development Workflow
1. Clone the repository
2. Install dependencies: `npm install`
3. Start development server: `npm start`
4. Make changes and test locally
5. Build for distribution: `npm run dist`

### Contributing
- Follow the existing code style
- Test all changes thoroughly before submitting PRs
- Update documentation for new features
- Ensure Proto branding consistency

## Security

- GitHub tokens are stored locally using Electron's localStorage
- No tokens are transmitted to external services
- All GitHub API calls are made directly from the app
- External links open in the default browser for security

## Support

Built by Block for monitoring the proto-fleet repository PRs.
