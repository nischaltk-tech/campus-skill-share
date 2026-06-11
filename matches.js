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

const querySnapshot =
await getDocs(
collection(db,"students")
);

const students = [];

querySnapshot.forEach((doc)=>{

students.push(doc.data());

});

const matchList =
document.getElementById("matchList");

for(let i=0;i<students.length;i++)
{
    for(let j=i+1;j<students.length;j++)
    {

        const studentA =
        students[i];

        const studentB =
        students[j];

        if(

            studentA.haveSkill === studentB.wantSkill

            &&

            studentA.wantSkill === studentB.haveSkill

        )
        {

            matchList.innerHTML += `

            <div class="card p-4 mb-3">

            <h3>🎉 Match Found</h3>

            <p>

            ${studentA.name}
            ↔
            ${studentB.name}

            </p>

            <p>

            ${studentA.haveSkill}
            ↔
            ${studentB.haveSkill}

            </p>

            </div>

            `;
        }

    }
}