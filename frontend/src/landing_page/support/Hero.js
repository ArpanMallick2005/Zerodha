import React from 'react'

function Hero() {
    return ( 
        <section className='container-fluid' id="supportHero">
            <div className='p-4' id="supportWrapper">
                <h4>Support Portal</h4>
                <a href="" style={{color:"white"}} id="track">Track Tickets</a>
            </div>
            <div className='row p-4 m-5'>
                <div className='col-6 p-5'>
                    <h1 className='fs-3 mb-3'>Search for an answer or browse help topics to create a ticket</h1>
                    <input placeholder="Eg. how do I activate F&O, why is my order getting rejected.." className='mb-2'/><br></br>
                    <a href="" style={{color:"white"}}>Track account opening</a>&nbsp;&nbsp;&nbsp;
                    <a href="" style={{color:"white"}}>Track segment activation</a>&nbsp;&nbsp;&nbsp;
                    <a href="" style={{color:"white"}}>Intraday margins</a><br></br>
                    <a href="" style={{color:"white"}}>Intraday margins</a>&nbsp;&nbsp;&nbsp;
                    <a href="" style={{color:"white"}}>Kite user manual</a>
                </div>
                <div className='col-6 p-5'>
                    <h1 className='fs-3 mb-3'>Featured</h1>
                    1.<a href="" style={{color:"white"}}>Current Takeovers and Delisting - January 2024</a><br></br><br></br>
                    2.<a href="" style={{color:"white"}}>Lastest Intraday Ieverages - MIS & CO</a>
                </div>
            </div>
        </section>
    );
}

export default Hero;