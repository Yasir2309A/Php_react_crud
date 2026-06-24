import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function Form() {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        salary: '',
        profile: null
    });

    const [preview, setPreview] = useState('');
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

        if (!formData.profile) {
            newErrors.profile = "Profile image is required";
        }

        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        if (!validate()) return;

        const data = new FormData();

        data.append("ename", formData.name);
        data.append("eemail", formData.email);
        data.append("esalary", formData.salary);
        data.append("profile", formData.profile);

        try {

            const res = await axios.post(
                "http://localhost/php_api/api/insert.php",
                data,
                {
                    headers: {
                        "Content-Type": "multipart/form-data"
                    }
                }
            );

            if (res.data.status) {

                alert("Employee Added Successfully");

                navigate('/list');

            } else {

                alert(res.data.message);
            }

        } catch (err) {

            console.log(err);
            alert("Server Error");
        }
    };

    return (
        <div className="container">

            <div
                className="row justify-content-center align-items-center"
                style={{ height: "100vh" }}
            >

                <div className="col-md-5">

                    <div className="card shadow p-4">

                        <h3 className="text-center text-primary mb-3">
                            Employee Form
                        </h3>

                        <form onSubmit={handleSubmit}>

                            <input
                                className="form-control"
                                name="name"
                                placeholder="Name"
                                value={formData.name}
                                onChange={handleinput}
                            />
                            <small className="text-danger">{errors.name}</small>

                            <input
                                className="form-control mt-2"
                                name="email"
                                placeholder="Email"
                                value={formData.email}
                                onChange={handleinput}
                            />
                            <small className="text-danger">{errors.email}</small>

                            <input
                                className="form-control mt-2"
                                name="salary"
                                placeholder="Salary"
                                value={formData.salary}
                                onChange={handleinput}
                            />
                            <small className="text-danger">{errors.salary}</small>

                            <input
                                type="file"
                                className="form-control mt-2"
                                name="profile"
                                accept=".jpg,.jpeg,.png,.gif"
                                onChange={handleinput}
                            />
                            <small className="text-danger">{errors.profile}</small>

                            {preview && (
                                <img
                                    src={preview}
                                    alt="preview"
                                    width="100"
                                    className="mt-2 rounded"
                                />
                            )}

                            <button className="btn btn-warning w-100 mt-3">
                                Submit
                            </button>

                        </form>

                    </div>

                </div>

            </div>

        </div>
    );
}

export default Form;