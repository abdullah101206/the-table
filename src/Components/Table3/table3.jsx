import React from "react";
import './table3.css'
import { Link, useNavigate } from "react-router-dom";

const Table3 = () => {
    const navigateback = useNavigate();
    return (
        <>
            <div className="page">
                <div className="card">
                    <h2 className="title">Application Fee</h2>
                    <p className="subtitle">
                        Payment is due 3 days prior to the start of the class
                    </p>
                    <div className="section">
                        <p className="label">Payment Method:</p>
                        <div className="checkbox-row">
                            <label>
                                <input type="checkbox" />
                                <span>Credit Card</span>
                            </label>
                            <label>
                                <input type="checkbox" />
                                <span>Mail a Check</span>
                            </label>
                            <label>
                                <input type="checkbox" />
                                <span>In-person at school</span>
                            </label>
                        </div>
                    </div>
                    <div className="actions">
                        <button className="back-btn" onClick={() => navigateback("/table2")}>Back</button>
                        <button className="submit-btn">Submit Form</button>
                    </div>
                </div>
            </div>
        </>
    )
}
export default Table3