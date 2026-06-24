import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';

function Edituser() {

    const navigate = useNavigate();
    const { id } = useParams();

    const [preview, setPreview] = useState('');

    const [formData, setFormData] = useState({
        id: '',
        name: '',
        email: '',
        salary: '',
        profile: null
    });

    const [errors, setErrors] = useState({});

    const handleinput = (e) => {

        const { name, value, files } = e.target;

        if (name === "profile") {

            const file = files[0];

            setFormData({
                ...formData,
                profile: file
            });

            if (file) {
                setPreview(URL.createObjectURL(file));
            }

        } else {

            setFormData({
                ...formData,
                [name]: value
            });
        }

        setErrors({
            ...errors,
            [name]: ''
        });
    };

    const validate = () => {

        let newErrors = {};

        if (!formData.name.trim()) {
            newErrors.name = "Name is required";
        }

        if (!formData.email.trim()) {
            newErrors.email = "Email is required";
        }

        if (!formData.salary.trim()) {
            newErrors.salary = "Salary is required";
        }

        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        if (!validate()) return;

        try {

            const data = new FormData();

            data.append("eid", formData.id);
            data.append("ename", formData.name);
            data.append("eemail", formData.email);
            data.append("esalary", formData.salary);

            if (formData.profile) {
                data.append("profile", formData.profile);
            }

            const res = await axios.post(
                "http://localhost/php_api/api/update.php",
                data,
                {
                    headers: {
                        "Content-Type": "multipart/form-data"
                    }
                }
            );

            if (res.data.status) {

                alert("Employee Updated Successfully");

                navigate('/list');

            } else {

                alert(res.data.message);

            }

        } catch (err) {

            console.log(err);
            alert("Server Error");

        }

    };

    useEffect(() => {

        const rowdata = async () => {

            const res = await fetch(
                `http://localhost/php_api/api/fetchid.php?id=${id}`
            );

            const result = await res.json();

            setFormData({
                id: result.id,
                name: result.name,
                email: result.email,
                salary: result.salary,
                profile: null
            });

            setPreview(
                `http://localhost/php_api/api/uploads/${result.profile}`
            );
        };

        rowdata();

    }, [id]);

    return (
        <div className="container">

            <div
                className="row justify-content-center align-items-center"
                style={{ height: "100vh" }}
            >

                <div className="col-md-5">

                    <div className="card shadow p-4">

                        <h3 className="text-center text-primary mb-3">
                            Update Employee
                        </h3>

                        <form onSubmit={handleSubmit}>

                            <input
                                type="hidden"
                                name="id"
                                value={formData.id}
                            />

                            <input
                                className="form-control"
                                name="name"
                                placeholder="Name"
                                value={formData.name}
                                onChange={handleinput}
                            />

                            <small className="text-danger">
                                {errors.name}
                            </small>

                            <input
                                className="form-control mt-2"
                                name="email"
                                placeholder="Email"
                                value={formData.email}
                                onChange={handleinput}
                            />

                            <small className="text-danger">
                                {errors.email}
                            </small>

                            <input
                                className="form-control mt-2"
                                name="salary"
                                placeholder="Salary"
                                value={formData.salary}
                                onChange={handleinput}
                            />

                            <small className="text-danger">
                                {errors.salary}
                            </small>

                            <input
                                type="file"
                                className="form-control mt-3"
                                name="profile"
                                accept=".jpg,.jpeg,.png,.gif"
                                onChange={handleinput}
                            />

                            <div className="text-center mt-3">

                                {preview && (
                                    <img
                                        src={preview}
                                        alt="Profile"
                                        width="120"
                                        height="120"
                                        className="rounded-circle border"
                                        style={{
                                            objectFit: "cover"
                                        }}
                                    />
                                )}

                            </div>

                            <button className="btn btn-warning w-100 mt-3">
                                Update
                            </button>

                        </form>

                    </div>

                </div>

            </div>

        </div>
    );
}

export default Edituser;