# 🖼️ How to Add Civic Workers Background to Homepage

## Quick Steps

### Option 1: Use Your Local Image (Recommended)

1. **Save the civic workers image** as `civic-workers.jpg`
2. **Place it** in the `public/images/` folder
3. **Open** `public/index.html`
4. **Find** the `.hero-wrapper` CSS (around line 25-30)
5. **Replace** the background line with:

```css
.hero-wrapper {
    min-height: 100vh;
    background: linear-gradient(rgba(30, 58, 138, 0.85), rgba(37, 99, 235, 0.75)), 
                url('images/civic-workers.jpg') center/cover;
    position: relative;
    overflow: hidden;
}
```

### Option 2: Use Online URL

If you have the image hosted online:

```css
.hero-wrapper {
    min-height: 100vh;
    background: linear-gradient(rgba(30, 58, 138, 0.85), rgba(37, 99, 235, 0.75)), 
                url('YOUR_IMAGE_URL_HERE') center/cover;
    position: relative;
    overflow: hidden;
}
```

## Professional Blue Overlay

The overlay colors match your new professional theme:
- `rgba(30, 58, 138, 0.85)` - Deep Blue (85% opacity)
- `rgba(37, 99, 235, 0.75)` - Royal Blue (75% opacity)

### Adjust Overlay Darkness

Change the last number (opacity) to adjust:
- `0.5` = Lighter (image more visible)
- `0.75` = Medium (current)
- `0.9` = Darker (text more readable)

Example for lighter overlay:
```css
background: linear-gradient(rgba(30, 58, 138, 0.5), rgba(37, 99, 235, 0.5)), 
            url('images/civic-workers.jpg') center/cover;
```

## Current Setup

The homepage currently uses:
- ✅ Professional blue gradient overlay
- ✅ Placeholder civic/street cleaning image from Unsplash
- ✅ Responsive design
- ✅ Text remains readable

## File Structure

```
smart-civic-portal/
├── public/
│   ├── images/
│   │   └── civic-workers.jpg  ← Save your image here
│   ├── index.html  ← Update this file
│   └── ...
```

## Testing

1. Save your changes
2. Refresh http://localhost:3000
3. You should see your civic workers image with blue overlay

## Troubleshooting

**Image not showing?**
- Check file path: `public/images/civic-workers.jpg`
- Check file name matches CSS exactly
- Try hard refresh (Ctrl+F5)
- Check browser console for errors

**Image too dark?**
- Reduce overlay opacity to 0.5 or 0.6

**Image too light?**
- Increase overlay opacity to 0.9

**Image not covering full screen?**
- Ensure `center/cover` is in the CSS
- Check image resolution (1920x1080+ recommended)

## Alternative: No Overlay

For no overlay (just the image):
```css
.hero-wrapper {
    background: url('images/civic-workers.jpg') center/cover;
}
```

## Alternative: Darker Overlay

For better text readability:
```css
.hero-wrapper {
    background: linear-gradient(rgba(0, 0, 0, 0.6), rgba(30, 58, 138, 0.7)), 
                url('images/civic-workers.jpg') center/cover;
}
```

Your homepage will look professional with the civic workers background! 🎨
