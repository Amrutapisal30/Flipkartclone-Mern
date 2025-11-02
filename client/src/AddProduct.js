import React, { useState } from 'react';
import axios from 'axios';

function AddProduct() {
  const [txt, setTxt] = useState({
    Productname: "",
    Description: "",
    Price: "",
    ImageUrl: ""
  });

  function submitHandler(e) {
    e.preventDefault();
    console.log(txt);
    axios.post("http://localhost:5008/create", txt)
      .then(res => alert("Product added successfully"))
      .catch(err => alert("Error adding product"));
  }

  function txtHandler(e) {
    const { name, value } = e.target;
    setTxt({ ...txt, [name]: value });
  }

  // Inline CSS
  const styles = {
    container: {
      maxWidth: '500px',
      margin: '40px auto',
      padding: '30px',
      border: '1px solid #ccc',
      borderRadius: '10px',
      boxShadow: '0 0 10px rgba(0, 0, 0, 0.1)',
      backgroundColor: '#f9f9f9',
      fontFamily: 'Arial, sans-serif'
    },
    heading: {
      textAlign: 'center',
      marginBottom: '20px',
      color: '#17a2b8'
    },
    input: {
      width: '100%',
      padding: '10px',
      marginBottom: '15px',
      borderRadius: '5px',
      border: '1px solid #ccc',
      fontSize: '16px',
      boxSizing: 'border-box'
    },
    submitButton: {
      width: '100%',
      padding: '12px',
      backgroundColor: '#17a2b8',
      color: '#fff',
      border: 'none',
      borderRadius: '5px',
      fontSize: '16px',
      cursor: 'pointer',
      transition: 'background 0.3s ease'
    }
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>Add New Product</h1>
      <form onSubmit={submitHandler}>
        <input
          type="text"
          name="Productname"
          placeholder="Enter Product Name"
          onChange={txtHandler}
          required
          style={styles.input}
        />
        <input
          type="text"
          name="Description"
          placeholder="Enter Description"
          onChange={txtHandler}
          required
          style={styles.input}
        />
        <input
          type="text"
          name="Price"
          placeholder="Enter Price"
          onChange={txtHandler}
          required
          style={styles.input}
        />
        <input
          type="text"
          name="ImageUrl"
          placeholder="Enter Image URL"
          onChange={txtHandler}
          required
          style={styles.input}
        />
        <input
          type="submit"
          value="Submit"
          style={styles.submitButton}
        />
      </form>
    </div>
  );
}

export default AddProduct;
