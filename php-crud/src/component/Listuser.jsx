import React, { useEffect, useState } from 'react';
import axios from 'axios';
import {Link, useNavigate } from 'react-router-dom';

function Listuser() {

    const [userDate, setUserData] = useState([]);
    const [message, setMessage] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        getata();
    }, []);

    // Fetch Data
    const getata = async () => {

        try {

            const res = await fetch(
                "http://localhost/php_api/api/fetch.php"
            );

            if (!res.ok) {
                setMessage("Server Error");
                return;
            }

            const data = await res.json();

            setUserData(data);

        }
        catch {

            setMessage("Server Not Running");

        }

    };

    // Delete User
   const handledelete = async (id) => {

    const confirmDelete = window.confirm(
        "Are you sure you want to delete this employee?"
    );

    if (!confirmDelete) {
        return;
    }

    try {

        const res = await axios.delete(
            "http://localhost/php_api/api/delete.php",
            {
                data: { id }
            }
        );

        if (res.data.status) {

            alert("Deleted Successfully");

            getata();

        } else {

            alert("Delete Failed");

        }

    }
    catch {

        alert("Server Error");

    }

};

    return (
        <>
            <div className="container mt-5">

                <div className="card shadow">

                    <div className="card-header d-flex justify-content-between align-items-center bg-primary text-white">

                        <h3>User List</h3>

                        <Link
                            type="button"
                            to="/form"
                            className="btn btn-info "
                        >
                            Add User
                        </Link>
                        

                    </div>

                    <div className="card-body">

                        <table className="table table-bordered table-hover text-center align-middle">

                            <thead>

                                <tr>
                                    <th>#</th>
                                    <th>Image</th>
                                    <th>Name</th>
                                    <th>Email</th>
                                    <th>Salary</th>
                                    <th>Action</th>
                                </tr>

                            </thead>

                            <tbody>

                                {
                                    message ?

                                        (
                                            <tr>

                                                <td colSpan="6">

                                                    <div className="alert alert-danger mb-0">

                                                        {message}

                                                    </div>

                                                </td>

                                            </tr>
                                        )

                                        :

                                        userDate.length > 0 ?

                                            userDate.map((data, index) => (

                                                <tr key={data.id}>

                                                    <td>{index + 1}</td>

                                                    <td>

                                                        <img
                                                            src={`http://localhost/php_api/api/uploads/${data.profile}`}
                                                            alt="Profile"
                                                            width="70"
                                                            height="70"
                                                            className="rounded-circle border"
                                                            style={{
                                                                objectFit: "cover"
                                                            }}
                                                        />

                                                    </td>

                                                    <td>{data.name}</td>

                                                    <td>{data.email}</td>

                                                    <td>{data.salary}</td>

                                                    <td>

                                                        <button
                                                            className="btn btn-danger btn-sm"
                                                            onClick={() => handledelete(data.id)}
                                                        >
                                                            Delete
                                                        </button>

                                                        <button
                                                            type="button"
                                                            className="btn btn-primary btn-sm ms-2"
                                                            onClick={() => navigate(`/edituser/${data.id}`)}
                                                        >
                                                            Edit
                                                        </button>

                                                    </td>

                                                </tr>

                                            ))

                                            :

                                            (
                                                <tr>

                                                    <td colSpan="6">

                                                        No Record Found

                                                    </td>

                                                </tr>
                                            )
                                }

                            </tbody>

                        </table>

                    </div>

                </div>

            </div>
        </>
    );
}

export default Listuser;