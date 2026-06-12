## 📄 README.md

````markdown id="readme_imgcli"
# 🖼️ img-cli

A simple but powerful CLI tool for image processing using Sharp.

It allows you to:
- Convert images to WebP
- Rename images in batch
- Generate multiple responsive sizes (thumbnails, etc.)

---

# 🚀 Installation

### Install globally (recommended)

```bash
pnpm install -g .
````

---

# ⚙️ Usage

## 🖼️ Convert images

Convert a single image:

```bash
img convert image.png
```

Convert a folder:

```bash
img convert ./images
```

Recursive mode + custom quality:

```bash
img convert ./images --recursive --quality 90
```

---

## ✏️ Rename images in batch

Rename all images in a folder:

```bash
img rename ./images foto
```

Start numbering from a specific index:

```bash
img rename . banner --start 10
```

Result:

```
banner_010.png
banner_011.png
banner_012.png
```

---

## 📦 Generate multiple sizes (thumbnails + responsive images)

Generate variants like:

* thumb
* small
* medium
* large

```bash
img sizes ./images
```

Custom output folder:

```bash
img sizes ./images --out dist
```

Recursive mode:

```bash
img sizes ./images --recursive
```

---

# 🧠 Features

* Built with Node.js + Sharp
* Fast batch processing
* CLI-based workflow
* Recursive folder support
* Web-ready WebP output
* Responsive image generation

---

# 📁 Output example

```
images/
  photo.png

images/variants/
  photo_thumb.webp
  photo_small.webp
  photo_medium.webp
  photo_large.webp
```

---

# 🛠️ Roadmap

* [ ] Config file support (img.config.json)
* [ ] Custom size presets
* [ ] Progress bar UI
* [ ] Dry-run mode
* [ ] Parallel job limiter
* [ ] HTML <picture> generator

---

# 📜 License

MIT

````

 