import React from 'react'

function Employeelist() {
    return (
        <div className="container mt-5">
            <div className="card shadow">
                <div className="card-header bg-dark text-white">
                    <h4 className="mb-0">Employee List</h4>
                </div>

                <div className="card-body">
                    <div className="table-responsive">
                        <table className="table table-bordered table-hover text-center align-middle">
                            <thead className="table-dark">
                                <tr>
                                    <th>#</th>
                                    <th>Name</th>
                                    <th>Email</th>
                                    <th>Salary</th>
                                    <th>Created At</th>
                                </tr>
                            </thead>

                            <tbody>
                                {/* API Data Yahan Show Hoga */}

                                {/* Example Row */}
                                <tr>
                                    <td>1</td>
                                    <td>Ali Khan</td>
                                    <td>ali@gmail.com</td>
                                    <td>50,000</td>
                                    <td>2026-06-23 10:30:15</td>
                                </tr>

                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Employeelist