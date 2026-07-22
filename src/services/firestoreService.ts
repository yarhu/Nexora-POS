import {
  collection,
  getDocs,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  onSnapshot,
  DocumentData,
  QuerySnapshot,
  FirestoreError,
} from "firebase/firestore";

import { db } from "../config/firebase";


const firestoreService = {

  // Get all documents
  async getAll(collectionName: string) {
    try {
      const snapshot = await getDocs(
        collection(db, collectionName)
      );

      return snapshot.docs.map((item) => ({
        id: item.id,
        ...item.data(),
      }));

    } catch (error) {
      console.error(
        `Error fetching ${collectionName}:`,
        error
      );
      throw error;
    }
  },


  // Add new document
  async add(
    collectionName: string,
    data: DocumentData
  ) {

    try {

      const ref = await addDoc(
        collection(db, collectionName),
        data
      );

      return {
        id: ref.id,
        ...data,
      };

    } catch (error) {

      console.error(
        `Error adding ${collectionName}:`,
        error
      );

      throw error;
    }
  },


  // Update document
  async update(
    collectionName: string,
    id: string,
    data: DocumentData
  ) {

    try {

      await updateDoc(
        doc(
          db,
          collectionName,
          id
        ),
        data
      );

    } catch(error){

      console.error(
        `Error updating ${collectionName}:`,
        error
      );

      throw error;
    }
  },


  // Delete document
  async remove(
    collectionName: string,
    id: string
  ) {

    try {

      await deleteDoc(
        doc(
          db,
          collectionName,
          id
        )
      );

    } catch(error){

      console.error(
        `Error deleting ${collectionName}:`,
        error
      );

      throw error;
    }
  },


  // Realtime listener
  subscribe(
    collectionName: string,
    callback: (data:any[]) => void
  ) {

    const unsubscribe = onSnapshot(
      collection(
        db,
        collectionName
      ),

      (snapshot: QuerySnapshot)=>{

        const data = snapshot.docs.map(
          (item)=>({
            id:item.id,
            ...item.data()
          })
        );

        callback(data);

      },

      (error:FirestoreError)=>{

        console.error(
          `Realtime error ${collectionName}:`,
          error
        );

      }

    );


    return unsubscribe;
  },


  // Specific collections shortcuts

  products() {
    return this.subscribe(
      "products",
      ()=>{}
    );
  },

  categories() {
    return this.subscribe(
      "categories",
      ()=>{}
    );
  },

  customers() {
    return this.subscribe(
      "customers",
      ()=>{}
    );
  },

  suppliers() {
    return this.subscribe(
      "suppliers",
      ()=>{}
    );
  },

  expenses() {
    return this.subscribe(
      "expenses",
      ()=>{}
    );
  },

  sales() {
    return this.subscribe(
      "sales",
      ()=>{}
    );
  }

};


export default firestoreService;