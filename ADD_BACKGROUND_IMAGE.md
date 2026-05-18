# 🖼️ How to Add Civic Workers Background Image

## Option 1: Save Your Image Locally (Recommended)

### Step 1: Save the Image
1. Save your civic workers image as `civic-workers.jpg`
2. Place it in the `public/images/` folder
3. The path should be: `public/images/civic-workers.jpg`

### Step 2: Update Homepage
Open `public/index.html` and find the `.hero-wrapper` style (around line 30).

Replace the current background with:
```css
.hero-wrapper {
    min-height: 100vh;
    background: linear-gradient(rgba(102, 126, 234, 0.85), rgba(118, 75, 162, 0.85)), 
                url('images/civic-workers.jpg') center/cover;
    position: relative;
    overflow: hidden;
}
```

### Step 3: Adjust Overlay Opacity (Optional)
The `rgba(102, 126, 234, 0.85)` controls the purple overlay:
- `0.85` = 85% opacity (darker)
- `0.5` = 50% opacity (lighter)
- `0.3` = 30% opacity (very light)

Example for lighter overlay:
```css
background: linear-gradient(rgba(102, 126, 234, 0.5), rgba(118, 75, 162, 0.5)), 
            url('images/civic-workers.jpg') center/cover;
```

## Option 2: Use Online Image URL

If you have the image hosted online, use the URL directly:

```css
.hero-wrapper {
    min-height: 100vh;
    background: linear-gradient(rgba(102, 126, 234, 0.85), rgba(118, 75, 162, 0.85)), 
                url('YOUR_IMAGE_URL_HERE') center/cover;
    position: relative;
    overflow: hidden;
}
```

## Current Setup

I've temporarily set it to use a similar civic/street cleaning image from Unsplash. To use your exact image:

1. Save your image to `public/images/civic-workers.jpg`
2. Update the URL in `public/index.html` line ~30
3. Refresh the page

## Background Properties Explained

```css
background: 
    linear-gradient(rgba(102, 126, 234, 0.85), rgba(118, 75, 162, 0.85)),  /* Purple overlay */
    url('images/civic-workers.jpg')  /* Your image */
    center/cover;  /* Center and cover entire area */
```

- **linear-gradient**: Adds colored overlay on top of image
- **center**: Centers the image
- **cover**: Scales image to cover entire area
- **no-repeat**: Prevents image repetition (optional)

## Additional Styling Options

### Blur Effect
```css
.hero-wrapper::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: url('images/civic-workers.jpg') center/cover;
    filter: blur(3px);
    z-index: -1;
}
```

### Parallax Effect
```css
.hero-wrapper {
    background-attachment: fixed;
}
```

### Darker Overlay
```css
background: linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), 
            url('images/civic-workers.jpg') center/cover;
```

## File Structure

```
smart-civic-portal/
├── public/
│   ├── images/
│   │   └── civic-workers.jpg  ← Place your image here
│   ├── index.html
│   └── ...
```

## Testing

1. Save your image
2. Update the CSS
3. Open http://localhost:3000
4. You should see your civic workers image with purple overlay

## Troubleshooting

**Image not showing?**
- Check file path is correct
- Ensure image is in `public/images/` folder
- Check image file name matches CSS
- Try hard refresh (Ctrl+F5)

**Image too dark?**
- Reduce overlay opacity: `rgba(102, 126, 234, 0.3)`

**Image too light?**
- Increase overlay opacity: `rgba(102, 126, 234, 0.9)`

**Image not covering full screen?**
- Ensure `center/cover` is in the CSS
- Check image resolution (recommended: 1920x1080 or higher)

Enjoy your customized homepage! 🎨
