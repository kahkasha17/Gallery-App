# Galaxetry

A modern infinite-scroll image gallery built with React, Axios, and Tailwind CSS. Galaxetry fetches images dynamically from the Picsum API and displays them in a responsive masonry-style layout.

---

## ✨ Features

* Infinite scroll image loading
* Masonry-style responsive gallery layout
* Dynamic image fetching using Axios
* Smooth responsive design with Tailwind CSS
* Reusable image card component (`ImgCardUI`)
* Loading message before images are fetched

---

## 🛠️ Tech Stack

* React
* Axios
* Tailwind CSS
* Picsum API

---

## 📂 Project Structure

```text
src/
├── components/
│   └── ImgCardUI.jsx
├── App.jsx
├── main.jsx
```

---

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/kahkasha17/galaxetry.git
cd galaxetry
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Start the Development Server

```bash
npm run dev
```

The app will run on:

```text
http://localhost:5173
```

---

## ⚙️ How It Works

* Images are fetched from the Picsum API.
* The gallery starts loading from page `2`.
* When the user scrolls near the bottom of the page, the next page is automatically fetched.
* Newly loaded images are appended to the existing gallery.

```js
const bottom =
  window.innerHeight + window.scrollY >=
  document.documentElement.scrollHeight - 100;
```

If the user reaches near the bottom:

```js
setPage((prev) => prev + 1);
```

---

## 🖼️ Screenshots

### Desktop View

![Desktop View](./screenshot-1.png)

### Mobile View

![Mobile View](./screenshot-2.png)

---

## 📸 Example Image Card Component

```jsx
const ImgCardUI = ({ data }) => {
  return (
    <div className="mb-4 break-inside-avoid overflow-hidden rounded-2xl">
      <img
        src={`https://picsum.photos/id/${data.id}/500/${
          data.id % 2 === 0 ? 600 : 350
        }`}
        alt={data.author}
        className="w-full rounded-2xl object-cover transition duration-300 hover:scale-105"
      />
    </div>
  );
};
```

---

## 🌐 API Used

```text
https://picsum.photos/v2/list?page=2&limit=15
```

---

## 📌 Future Improvements

* Add search functionality
* Add image categories
* Add loading skeletons
* Add dark/light mode toggle
* Add image modal preview on click
* Optimize infinite scroll using Intersection Observer

---

## 🤝 Contributing

Contributions, suggestions, and improvements are welcome.

```bash
1. Fork the repository
2. Create a new branch
3. Make your changes
4. Commit and push
5. Open a Pull Request
```

---

Made with ❤️ using React and Tailwind CSS
