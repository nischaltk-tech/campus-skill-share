// Firebase Imports
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";

import {
    getFirestore,
    collection,
    addDoc
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";


// ==========================================
// PASTE YOUR FIREBASE CONFIG HERE
// ==========================================

const firebaseConfig = {
  apiKey: "AIzaSyCRF7yZ9hK-7bu6i4jDihJzml_mQDogABQ",
  authDomain: "campus-skill-exchange-e7ebd.firebaseapp.com",
  projectId: "campus-skill-exchange-e7ebd",
  storageBucket: "campus-skill-exchange-e7ebd.firebasestorage.app",
  messagingSenderId: "368827935442",
  appId: "1:368827935442:web:90a14d93c815107c355b0b"
};


// ==========================================
// INITIALIZE FIREBASE
// ==========================================

const app = initializeApp(firebaseConfig);

const db = getFirestore(app);

console.log("Firebase Connected Successfully");


// ==========================================
// GET FORM
// ==========================================

const form = document.getElementById("studentForm");


// ==========================================
// FORM SUBMIT EVENT
// ==========================================

form.addEventListener("submit", async (e) => {

    e.preventDefault();

    try {

        const name = document.getElementById("name").value;

        const email = document.getElementById("email").value;

        const haveSkill = document.getElementById("haveSkill").value;

        const wantSkill = document.getElementById("wantSkill").value;


        // Save to Firestore

        await addDoc(collection(db, "students"), {

            name: name,

            email: email,

            haveSkill: haveSkill,

            wantSkill: wantSkill,

            createdAt: new Date()

        });


        alert("Student Registered Successfully!");

        form.reset();

        console.log("Data Saved Successfully");

    }

    catch (error) {

        console.error("Error Saving Data:", error);

        alert("Something went wrong!");

    }

});