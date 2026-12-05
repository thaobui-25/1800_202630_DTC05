    # Fashioning

## Overview

Fashioning is a LavaScript web application that helps college students plan their outfits ahead of time. Users sign up, add their clothing items (shirts and pants) with a name, colour and image, and browse them as a closet of photo cards. They can then combine one shirt and one pair of pants into an outfit and mark their favourite outfits for easy access later.

Developed for the COMP 1800 course, this project applies User-Centred Design practices and agile project management, and demonstrates integration with Firebase backend services for authentication and for storing each user's items, outfits and favourites.

---

## Features

- Sign up, log in and log out with a private account
- Add clothing items with a name, type (shirt or pants), colour and image URL
- Browse your closet as a grid of photo cards
- Create an outfit by selecting one shirt and one pair of pants
- View your saved outfits as shirt-and-pants pairs on the home page
- Mark and unmark outfits as favourites
- Responsive, mobile-first design for phones and desktop

---

## Technologies Used

- **Frontend**: HTML, CSS, JavaScript
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Backend**: Firebase for hosting
- **Database**: Firestore

---

## Usage

To run the application locally:

1.  **Clone** the repository.
2.  **Install dependencies** by running `npm install` in the project root directory.
3.  **Start the development server** by running the command: `npm run dev`.
4.  Open your browser and visit the local address shown in your terminal (usually `http://localhost:5173` or similar).

Once the application is running:

1. Adding a clothing item.
2. Creating outfits by pairing a shirt and pant.
3. Inspect or like the outfit.

---

## Project Structure

```
1800_202630_DTC05/
├── src/
│   ├── main.js
├── components/
│   └── site-footer.js
|   └── site-navbar.js
├── styles/
│   └── style.css
├── public/
├── images/
├── index.html
├── login.html
├── signup.html
├── main.html
├── add.html
├── closet.html
├── eachClothing.html
├── package-lock.json
├── package.json
├── vite.config.js
├── .firebaserc
├── firebase.json
├── .gitignore
├── .env_template
├── README.md
```

---

## Contributors
- **Tuan Khai Nguyen** - BCIT CST international student from Ho Chi Minh City, Vietnam. I like HTML, CSS, and Python the most!
- **Vinh** - I like to go to the beach.

---

## Acknowledgments

---

## Limitations and Future Work

### Limitations
- Users paste an image URL, because photo uploads aren't built yet.
- Outfits only support shirts and pants.
- Items and outfits can't be edited or deleted in the app.
- There's no search or category filter in the closet.
- Outfits can't be planned for a specific day.
- Item IDs come from the item's name, so a second item with the same name replaces the first.


### Future Work
- Photo upload with Firebase Storage or the phone camera.
- Edit and delete for items and outfits.
- More clothing types (shoes, jackets, accessories).
- Search and filters by type, colour and favourites.
- Calendar planning, so users can assign an outfit to each day.
- Weather-based outfit suggestions.
- Loading indicators and clearer error messages.

---

## License

This project is licensed under the MIT License. See the LICENSE file for details.
