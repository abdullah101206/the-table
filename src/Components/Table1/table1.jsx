import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./table1.css";

const Table1 = () => {
    const navigate = useNavigate();

    const countries = [
        'Afghanistan', 'Albania', 'Algeria', 'Andorra', 'Angola', 'Antigua and Barbuda', 'Argentina', 'Armenia', 'Australia', 'Austria', 'Azerbaijan',
        'Bahamas', 'Bahrain', 'Bangladesh', 'Barbados', 'Belarus', 'Belgium', 'Belize', 'Benin', 'Bhutan', 'Bolivia', 'Bosnia and Herzegovina', 'Botswana', 'Brazil', 'Brunei', 'Bulgaria', 'Burkina Faso', 'Burundi',
        'Cambodia', 'Cameroon', 'Canada', 'Cape Verde', 'Central African Republic', 'Chad', 'Chile', 'China', 'Colombia', 'Comoros', 'Congo', 'Costa Rica', 'Croatia', 'Cuba', 'Cyprus', 'Czech Republic',
        'Denmark', 'Djibouti', 'Dominica', 'Dominican Republic',
        'Ecuador', 'Egypt', 'El Salvador', 'Equatorial Guinea', 'Eritrea', 'Estonia', 'Eswatini', 'Ethiopia',
        'Fiji', 'Finland', 'France',
        'Gabon', 'Gambia', 'Georgia', 'Germany', 'Ghana', 'Greece', 'Grenada', 'Guatemala', 'Guinea', 'Guinea-Bissau', 'Guyana',
        'Haiti', 'Honduras', 'Hungary',
        'Iceland', 'India', 'Indonesia', 'Iran', 'Iraq', 'Ireland', 'Italy',
        'Jamaica', 'Japan', 'Jordan',
        'Kazakhstan', 'Kenya', 'Kiribati', 'Kuwait', 'Kyrgyzstan',
        'Laos', 'Latvia', 'Lebanon', 'Lesotho', 'Liberia', 'Libya', 'Liechtenstein', 'Lithuania', 'Luxembourg',
        'Madagascar', 'Malawi', 'Malaysia', 'Maldives', 'Mali', 'Malta', 'Marshall Islands', 'Mauritania', 'Mauritius', 'Mexico', 'Micronesia', 'Moldova', 'Monaco', 'Mongolia', 'Montenegro', 'Morocco', 'Mozambique', 'Myanmar',
        'Namibia', 'Nauru', 'Nepal', 'Netherlands', 'New Zealand', 'Nicaragua', 'Niger', 'Nigeria', 'North Korea', 'North Macedonia', 'Norway',
        'Oman',
        'Pakistan', 'Palestine', 'Palau', 'Panama', 'Papua New Guinea', 'Paraguay', 'Peru', 'Philippines', 'Poland', 'Portugal',
        'Qatar',
        'Romania', 'Russia', 'Rwanda',
        'Saint Kitts and Nevis', 'Saint Lucia', 'Saint Vincent and the Grenadines', 'Samoa', 'San Marino', 'Sao Tome and Principe', 'Saudi Arabia', 'Senegal', 'Serbia', 'Seychelles', 'Sierra Leone', 'Singapore', 'Slovakia', 'Slovenia', 'Solomon Islands', 'Somalia', 'South Africa', 'South Korea', 'South Sudan', 'Spain', 'Sri Lanka', 'Sudan', 'Suriname', 'Sweden', 'Switzerland', 'Syria',
        'Tajikistan', 'Tanzania', 'Thailand', 'Timor-Leste', 'Togo', 'Tonga', 'Trinidad and Tobago', 'Tunisia', 'Turkey', 'Turkmenistan', 'Tuvalu',
        'Uganda', 'Ukraine', 'United Arab Emirates', 'United Kingdom', 'United States', 'Uruguay', 'Uzbekistan',
        'Vanuatu', 'Vatican City', 'Venezuela', 'Vietnam',
        'Yemen',
        'Zambia', 'Zimbabwe'
    ];

    const days = Array.from({ length: 31 }, (_, i) => i + 1);
    const months = [
        "January", "February", "March", "April", "May", "June",
        "July", "August", "September", "October", "November", "December"
    ];
    const currentYear = new Date().getFullYear();
    const years = Array.from({ length: currentYear - 1991 }, (_, i) => 1992 + i);

    const [formData, setFormData] = useState({
        firstName: "",
        middleName: "",
        lastName: "",
        gender: "",
        country: "",
        day: "",
        month: "",
        year: "",
        email: "",
        phone: "",
        address1: "",
        address2: "",
        city: "",
        state: "",
        zip: "",
        emergencyEmail: "",
        relation: "",
        language: ""
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Form Submitted:", formData);
        navigate("/table2");
    };

    return (
        <div className="container">
            <form onSubmit={handleSubmit}>
                <h2 className="title">COLLEGE ADMISSIONS FORM</h2>
                <p className="subtitle">Enter your admission information below</p>
                <hr />
                <label className="section-label">Name</label>
                <div className="row three">
                    <input type="text" name="firstName" value={formData.firstName} onChange={handleChange} required />
                    <input type="text" name="middleName" value={formData.middleName} onChange={handleChange} />
                    <input type="text" name="lastName" value={formData.lastName} onChange={handleChange} required />
                </div>
                <label className="section-label">Birth Date</label>
                <div className="row three">
                    <select name="month" value={formData.month} onChange={handleChange} required>
                        <option value="">Month</option>
                        {months.map((m) => (
                            <option key={m} value={m}>{m}</option>
                        ))}
                    </select>

                    <select name="day" value={formData.day} onChange={handleChange} required>
                        <option value="">Day</option>
                        {days.map((d) => (
                            <option key={d} value={d}>{d}</option>
                        ))}
                    </select>

                    <select name="year" value={formData.year} onChange={handleChange} required>
                        <option value="">Year</option>
                        {years.map((y) => (
                            <option key={y} value={y}>{y}</option>
                        ))}
                    </select>
                </div>

                <div className="row two">
                    <div>
                        <label className="section-label">Gender</label>
                        <div className="inline">
                            <label>
                                <input
                                    type="radio"
                                    name="gender"
                                    value="Male"
                                    checked={formData.gender === "Male"}
                                    onChange={handleChange}
                                /> Male
                            </label>
                            <label>
                                <input
                                    type="radio"
                                    name="gender"
                                    value="Female"
                                    checked={formData.gender === "Female"}
                                    onChange={handleChange}
                                /> Female
                            </label>
                        </div>
                    </div>

                    <div>
                        <label className="section-label">Country</label>
                        <select name="country" value={formData.country} onChange={handleChange} required>
                            <option value="">Select Country</option>
                            {countries.map((c) => (
                                <option key={c} value={c}>{c}</option>
                            ))}
                        </select>
                    </div>
                </div>

                <div className="row two">
                    <div>
                        <label className="section-label">Phone</label>
                        <input type="tel" name="phone" value={formData.phone} onChange={handleChange} required />
                    </div>

                    <div>
                        <label className="section-label">Email</label>
                        <input type="email" name="email" value={formData.email} onChange={handleChange} required />
                    </div>
                </div>

                <label className="section-label">Mailing Address</label>
                <input type="text" name="address1" value={formData.address1} onChange={handleChange} placeholder="Street Address" required />
                <input type="text" name="address2" value={formData.address2} onChange={handleChange} placeholder="Address Line 2" />

                <div className="row two">
                    <input type="text" name="city" value={formData.city} onChange={handleChange} placeholder="City" required />
                    <input type="text" name="state" value={formData.state} onChange={handleChange} placeholder="State / Province" required />
                </div>

                <input type="text" name="zip" value={formData.zip} onChange={handleChange} placeholder="Postal / Zip Code" required />

                <label className="section-label">Emergency Contact</label>
                <div className="row two">
                    <input
                        type="email"
                        name="emergencyEmail"
                        value={formData.emergencyEmail}
                        onChange={handleChange}
                        placeholder="Emergency Email"
                        required
                    />
                    <input
                        type="text"
                        name="relation"
                        value={formData.relation}
                        onChange={handleChange}
                        placeholder="Relationship"
                        required
                    />
                </div>

                <label className="section-label">
                    Do you speak any language other than English?
                </label>
                <div className="inline">
                    <label>
                        <input
                            type="radio"
                            name="language"
                            value="Yes"
                            checked={formData.language === "Yes"}
                            onChange={handleChange}
                        /> Yes
                    </label>
                    <label>
                        <input
                            type="radio"
                            name="language"
                            value="No"
                            checked={formData.language === "No"}
                            onChange={handleChange}
                        /> No
                    </label>
                </div>

                <hr />
                <div className="btn-wrap">
                    <button type="submit" className="next_btn">Next</button>
                </div>
            </form>
        </div>
    );
};

export default Table1;