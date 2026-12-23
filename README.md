# GamRent

**Find a place to rent in The Gambia.**

GamRent is a website where landlords post rooms and apartments, and people looking for a home can search, see them on a map and contact the landlord.

## Who uses it

| Who          | What they can do                                                                 |
| ------------ | -------------------------------------------------------------------------------- |
| **Visitor**  | Look at all places, search, filter and see the map                               |
| **Renter**   | Everything a visitor can do, plus send a message to a landlord                   |
| **Landlord** | Post places with photos and a price, mark them taken, read messages from renters |
| **Admin**    | Remove fake or bad listings                                                      |

## What you can do

- Make an account and log in
- Search by area, price and number of bedrooms
- See every place on a map
- Look at photos and details of each place
- Send the landlord a message about a place
- Landlords: add, change or remove their places
- Works on a phone and a laptop

## How it works

```
You (phone or laptop)  →  Website  →  Server  →  Database
                                         ↓
                                  Photos are stored online
```

- **Website:** what you see and click (React)
- **Server:** does the work behind the scenes (Node + Express)
- **Database:** keeps users, places and messages (MongoDB)

## Run it on your computer

You need [Node.js](https://nodejs.org) installed and the `.env` settings file from Sirre (it holds the passwords, so it is not on GitHub).

1. Put the `.env` file inside the `backend` folder.
2. Copy `frontend/.env.example` to a new file called `frontend/.env`.
3. In a terminal, from the main `gamrent` folder, install everything once:

   ```
   npm run install-all
   ```

4. Start the website and the server together:

   ```
   npm start
   ```

5. Open http://localhost:5173 in your browser.

Lines starting with `[backend]` come from the server and lines starting with `[frontend]` come from the website. Press **Ctrl + C** to stop both.

Run these from the main `gamrent` folder, not inside `backend` or `frontend`. If you see "Could not read package.json", you are in the wrong folder.

## Team

Sirre and Omar, Internet and Web Programming II.
