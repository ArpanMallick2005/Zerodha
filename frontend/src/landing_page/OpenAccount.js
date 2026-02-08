import React from 'react';

import { Link } from 'react-router-dom';

function OpenAccount() {
    return ( 
        <div className='container p-5 mb-5 mt-5'>
            <div className='row text-center'>
                <h1 className='mt-5 mb-3'>Open a Zerodha account</h1>
                <p className='mb-3'>Modern platforms and apps, <i className="fa-solid fa-indian-rupee-sign"></i>0 investments, and flat <i className="fa-solid fa-indian-rupee-sign"></i>20 intraday and F&O trades.</p>
                <Link to="/signup" className="btn btn-primary col-2 offset-3 mb-5 p-2" style={{margin:"0 auto", textDecoration: "none"}}>Sign up now</Link>
            </div>
        </div>
    );
}

export default OpenAccount;