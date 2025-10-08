# Deployment Guide for Task Management Board

## Vercel Deployment

### Prerequisites

- GitHub repository connected to Vercel
- Node.js 18+ environment

### Build Configuration

The project is optimized for Vercel deployment with the following configurations:

#### 1. Package.json

```json
{
	"homepage": ".",
	"scripts": {
		"build": "GENERATE_SOURCEMAP=false react-scripts build"
	}
}
```

#### 2. Vercel.json

```json
{
	"version": 2,
	"builds": [
		{
			"src": "package.json",
			"use": "@vercel/static-build",
			"config": {
				"distDir": "build"
			}
		}
	],
	"routes": [
		{
			"src": "/static/(.*)",
			"headers": {
				"cache-control": "public, max-age=31536000, immutable"
			}
		},
		{
			"src": "/(.*)",
			"dest": "/index.html"
		}
	],
	"env": {
		"GENERATE_SOURCEMAP": "false",
		"CI": "false"
	}
}
```

#### 3. .npmrc

```
legacy-peer-deps=true
```

### Build Process

1. **Dependencies**: All modern, non-deprecated packages
2. **Drag & Drop**: Using @dnd-kit (modern replacement for react-beautiful-dnd)
3. **Bundle Size**: Optimized to 222.97 kB (gzipped)
4. **Source Maps**: Disabled for production
5. **Dependencies**: Resolved with legacy-peer-deps

### Features

- ✅ Drag and Drop functionality
- ✅ Cross-column task movement
- ✅ Within-column reordering
- ✅ Modern UI with Ionic React
- ✅ Responsive design
- ✅ TypeScript support
- ✅ State persistence with Zustand

### Deployment Steps

1. Connect GitHub repository to Vercel
2. Vercel will automatically detect the build configuration
3. Deploy from main branch
4. No additional environment variables needed

### Troubleshooting

- If build fails, ensure Node.js 18+ is used
- Check that all dependencies are properly installed
- Verify that GENERATE_SOURCEMAP=false is set
- Ensure legacy-peer-deps=true is in .npmrc

### Performance

- **Bundle Size**: 222.97 kB (main JS)
- **CSS Size**: 9.13 kB
- **Total Assets**: Optimized for fast loading
- **Caching**: Static assets cached for 1 year
