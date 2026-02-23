import React, { useState } from "react";
import './table1.css';
import { Link, useNavigate } from "react-router-dom";

const Table1 = () => {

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
        'January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December'
    ];
    const currentYear = new Date().getFullYear();
    const years = [];
    for (let y = 1992; y <= currentYear; y++) years.push(y);
    const [handleForm, SetHandleForm] = useState({
        firstName: '', middleName: '', lastName: '', gender: '', country: '', day: '', month: '', year: '',
        email: '', number: '', address1: '', address2: '', city: '', state: '', zip: '', emergencyFirst: '',
        emergencyLast: '', relation: '', phone: '', language: ''
    });
    const formData = (e) => {
        const { name, value } = e.target;
        SetHandleForm(prev => ({
            ...prev, [name]: value
        }));
    };  
    const Next = (e) => {
        e.preventDefault();
        console.log('Next Button', handleForm);
    };
    const navigate = useNavigate();

    return (
        <>
            <div className="container">
                <h2 className="title">COLLEGE ADMISSIONS FORM</h2>
                <p className="subtitle">Enter your admission information below</p>
                <hr />
                <label className="section-label">Name</label>
                <div className="row three">
                    <input type="text" name="firstName" value={handleForm.firstName} onChange={formData} />
                    <input type="text" name="middleName" value={handleForm.middleName} onChange={formData} />
                    <input type="text" name="lastName" value={handleForm.lastName} onChange={formData} />
                </div>
                <div className="row three labels">
                    <span>First Name</span>
                    <span>Middle Initial</span>
                    <span>Last Name</span>
                </div>
                <label className="section-label">Birth Date</label>
                <div className="row three">
                    <select name="month" value={handleForm.month} onChange={formData}>
                        <option value="">Please select a month</option>
                        {months.map(m => <option key={m}>{m}</option>)}
                    </select>
                    <select name="day" value={handleForm.day} onChange={formData}>
                        <option value="">Please select a day</option>
                        {days.map(d => <option key={d}>{d}</option>)}
                    </select>
                    <select name="year" value={handleForm.year} onChange={formData}>
                        <option value="">Please select a year</option>
                        {years.map(y => <option key={y}>{y}</option>)}
                    </select>
                </div>
                <div className="row three labels">
                    <span>Month</span>
                    <span>Day</span>
                    <span>Year</span>
                </div>
                <div className="row two">
                    <div>
                        <label className="section-label">Gender</label>
                        <div className="inline">
                            <input type="radio" name="gender" value="Male" onChange={formData} /> Male
                            <input type="radio" name="gender" value="Female" onChange={formData} /> Female
                        </div>
                    </div>
                    <div>
                        <label className="section-label">Of which country are you a citizen?</label>
                        <select name="country" value={handleForm.country} onChange={formData}>
                            <option value="">Please Select</option>
                            {countries.map(c => <option key={c}>{c}</option>)}
                        </select>
                    </div>
                </div>
                <div className="row two">
                    <div>
                        <label className="section-label">Phone</label>
                        <input type="text" name="phone" value={handleForm.phone} onChange={formData} />
                        <small>(000) 000-0000</small>
                    </div>
                    <div>
                        <label className="section-label">E-mail Address</label>
                        <input type="text" name="email" value={handleForm.email} onChange={formData} />
                        <small>example@example.com</small>
                    </div>
                </div>
                <label className="section-label">Mailing Address</label>
                <input type="text" className="full" />
                <small>Street Address</small>
                <input type="text" className="full" />
                <small>Street Address Line 2</small>
                <div className="row two">
                    <div>
                        <input type="text" />
                        <small>City</small>
                    </div>
                    <div>
                        <input type="text" />
                        <small>State / Province</small>
                    </div>
                </div>
                <input type="text" />
                <small>Postal / Zip Code</small>
                <label className="section-label">Emergency Contact</label>
                <div className="row two">
                    <input type="text" placeholder="E-mail Address" />
                    <input type="text" placeholder="Relationship" />
                </div>
                <label className="section-label">
                    Do you speak any languages other than English?
                </label>
                <div className="inline">
                    <input type="radio" name="language" value="Yes" onChange={formData} /> Yes
                    <input type="radio" name="language" value="No" onChange={formData} /> No
                </div>
                <hr />
                <div className="btn-wrap">
                    <button className="next_btn" onClick={() => navigate("/table2")}>Next</button>
                </div>
            </div>
        </>
    );
};
export default Table1