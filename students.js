console.log("students.js is running");
import { initializeApp }
from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";

import {
getFirestore,
collection,
getDocs
}
from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyCRF7yZ9hK-7bu6i4jDihJzml_mQDogABQ",
  authDomain: "campus-skill-exchange-e7ebd.firebaseapp.com",
  projectId: "campus-skill-exchange-e7ebd",
  storageBucket: "campus-skill-exchange-e7ebd.firebasestorage.app",
  messagingSenderId: "368827935442",
  appId: "1:368827935442:web:90a14d93c815107c355b0b"
};

const app =
initializeApp(firebaseConfig);

const db =
getFirestore(app);

const studentList =
document.getElementById("studentList");

const querySnapshot =
await getDocs(
collection(db,"students")
);

querySnapshot.forEach((doc) => {

    const student = doc.data();

    studentList.innerHTML += `

    <div class="card p-3 mb-3">

        <h3>${student.name}</h3>

        <p>
            Has: ${student.haveSkill}
        </p>

        <p>
            Wants: ${student.wantSkill}
        </p>

    </div>

    `;

});