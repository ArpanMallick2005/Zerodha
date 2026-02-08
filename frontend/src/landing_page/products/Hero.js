import React from 'react';

function Hero() {
    return ( 
        <div className='container mt-5 text-center border-bottom mb-5'>
            <div className='row p-3'>
                <h1 className='mb-3'>Technology</h1>
                <h4 className='text-muted mb-3'>Sleek, modern and intuitive trading platforms</h4>
                <p className='mt-2 mb-5'>Check out our <a href="" style={{textDecoration:"none"}}>investment offerings <i class="fa-solid fa-arrow-right"></i></a></p>
            </div>
        </div>
    );
}

export default Hero;