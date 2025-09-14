import React, { useState, useEffect } from 'react';
import './App.css';
import { auth, db } from './firebase';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';

import Login from './components/Login';
import Register from './components/Register';

function App() {
  const [currentUser, setCurrentUser] = useState(null);
  const [playerData, setPlayerData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        // User is signed in.
        setCurrentUser(user);
        // Fetch player data from Firestore
        const playerDocRef = doc(db, 'users', user.uid);
        const playerDocSnap = await getDoc(playerDocRef);
        if (playerDocSnap.exists()) {
          setPlayerData(playerDocSnap.data());
        } else {
          console.log("No such player document!");
        }
      } else {
        // User is signed out.
        setCurrentUser(null);
        setPlayerData(null);
      }
      setLoading(false);
    });

    // Cleanup subscription on unmount
    return () => unsubscribe();
  }, []);

  const handleLogout = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error("Error signing out: ", error);
    }
  };

  if (loading) {
    return (
      <div className="App">
        <header className="App-header">
          <h1>Loading...</h1>
        </header>
      </div>
    );
  }

  return (
    <div className="App">
      <header className="App-header">
        <h1>Kingdoms Game</h1>
        {currentUser ? (
          <div>
            {playerData ? (
              <>
                <h2>Welcome, {playerData.kingdomName}!</h2>
                <p>Gold: {playerData.gold}</p>
              </>
            ) : (
              <h2>Welcome, {currentUser.email}!</h2>
            )}
            <button onClick={handleLogout}>Logout</button>
          </div>
        ) : (
          <div className="auth-container">
            <Register />
            <Login />
          </div>
        )}
      </header>
    </div>
  );
}

export default App;