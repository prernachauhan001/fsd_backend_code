import { useEffect, useState } from "react";

import "./App.css";


const API_URL =
  "http://localhost:3000/api/requests";


function App() {

  const [requests, setRequests] =
    useState([]);


  const [formData, setFormData] =
    useState({

      studentName: "",

      email: "",

      category: "",

      description: "",

      priority: ""

    });


  const [editingId, setEditingId] =
    useState(null);


  // ==============================
  // GET ALL REQUESTS
  // ==============================

  const getRequests = async () => {

    try {

      const response =
        await fetch(API_URL);


      const data =
        await response.json();


      setRequests(data);

    } catch (error) {

      console.log(
        "Error:",
        error
      );

    }

  };


  useEffect(() => {

    getRequests();

  }, []);


  // ==============================
  // INPUT CHANGE
  // ==============================

  const handleChange = (event) => {

    setFormData({

      ...formData,

      [event.target.name]:
        event.target.value

    });

  };


  // ==============================
  // SUBMIT
  // ==============================

  const handleSubmit = async (event) => {

    event.preventDefault();


    try {

      const url = editingId

        ? `${API_URL}/${editingId}`

        : API_URL;


      const method = editingId
        ? "PUT"
        : "POST";


      const response =
        await fetch(url, {

          method: method,

          headers: {
            "Content-Type":
              "application/json"
          },

          body:
            JSON.stringify(formData)

        });


      const data =
        await response.json();


      if (!response.ok) {

        alert(
          data.message ||
          "Something went wrong"
        );

        return;

      }


      alert(

        editingId

          ? "Request updated!"

          : "Request submitted!"

      );


      setFormData({

        studentName: "",

        email: "",

        category: "",

        description: "",

        priority: ""

      });


      setEditingId(null);


      getRequests();


    } catch (error) {

      console.log(error);

      alert(
        "Cannot connect to server"
      );

    }

  };


  // ==============================
  // EDIT
  // ==============================

  const editRequest = (request) => {

    setEditingId(request.id);


    setFormData({

      studentName:
        request.studentName,

      email:
        request.email,

      category:
        request.category,

      description:
        request.description,

      priority:
        request.priority

    });

  };


  // ==============================
  // DELETE
  // ==============================

  const deleteRequest = async (id) => {

    const confirmDelete =
      window.confirm(
        "Delete this request?"
      );


    if (!confirmDelete) {

      return;

    }


    try {

      await fetch(
        `${API_URL}/${id}`,

        {
          method: "DELETE"
        }
      );


      getRequests();


    } catch (error) {

      console.log(error);

    }

  };


  // ==============================
  // UI
  // ==============================

  return (

    <div className="app">


      <header>

        <h1>
          Campus Request Manager
        </h1>

        <p>
          Submit and manage campus-related
          problems or requests
        </p>

      </header>


      <main>


        {/* FORM */}

        <section className="box">

          <h2>

            {editingId
              ? "Update Request"
              : "Submit Request"}

          </h2>


          <form
            onSubmit={handleSubmit}
          >


            <label>
              Student Name
            </label>

            <input

              type="text"

              name="studentName"

              value={
                formData.studentName
              }

              onChange={
                handleChange
              }

              required

            />


            <label>
              Email
            </label>

            <input

              type="email"

              name="email"

              value={
                formData.email
              }

              onChange={
                handleChange
              }

              required

            />


            <label>
              Category
            </label>

            <select

              name="category"

              value={
                formData.category
              }

              onChange={
                handleChange
              }

              required

            >

              <option value="">
                Select Category
              </option>

              <option value="Facilities">
                Facilities
              </option>

              <option value="IT Support">
                IT Support
              </option>

              <option value="Library">
                Library
              </option>

              <option value="Hostel">
                Hostel
              </option>

              <option value="Transport">
                Transport
              </option>

              <option value="Academic">
                Academic
              </option>

              <option value="Other">
                Other
              </option>

            </select>


            <label>
              Problem Description
            </label>

            <textarea

              name="description"

              value={
                formData.description
              }

              onChange={
                handleChange
              }

              required

            />


            <label>
              Priority
            </label>

            <select

              name="priority"

              value={
                formData.priority
              }

              onChange={
                handleChange
              }

              required

            >

              <option value="">
                Select Priority
              </option>

              <option value="Low">
                Low
              </option>

              <option value="Medium">
                Medium
              </option>

              <option value="High">
                High
              </option>

            </select>


            <button type="submit">

              {editingId
                ? "Update Request"
                : "Submit Request"}

            </button>


          </form>

        </section>


        {/* REQUESTS */}

        <section className="box">

          <h2>
            Submitted Requests
          </h2>


          {requests.length === 0 && (

            <p>
              No requests submitted yet.
            </p>

          )}


          {requests.map(
            (request) => (

              <div
                className="request"
                key={request.id}
              >

                <h3>
                  {request.category}
                </h3>


                <p>

                  <strong>
                    Student:
                  </strong>{" "}

                  {request.studentName}

                </p>


                <p>

                  <strong>
                    Email:
                  </strong>{" "}

                  {request.email}

                </p>


                <p>

                  <strong>
                    Description:
                  </strong>{" "}

                  {request.description}

                </p>


                <p>

                  <strong>
                    Priority:
                  </strong>{" "}

                  {request.priority}

                </p>


                <button
                  className="edit"
                  onClick={() =>
                    editRequest(
                      request
                    )
                  }
                >

                  Edit

                </button>


                <button
                  className="delete"
                  onClick={() =>
                    deleteRequest(
                      request.id
                    )
                  }
                >

                  Delete

                </button>

              </div>

            )
          )}

        </section>

      </main>

    </div>

  );

}


export default App;