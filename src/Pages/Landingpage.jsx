import React from 'react'
import Carousel from 'react-bootstrap/Carousel';


function Landingpage() {
  return (
    <div>
      <section>
         <Carousel>
      <Carousel.Item>
        {/* <ExampleCarouselImage text="First slide" /> */}
        <img src="https://img.pikbest.com/ai/illus_our/20230413/e32c0e9dfed4b5a4003d77437d9187c5.jpg!bw700" width={'100%'} height={'700px'} alt="" />
        <Carousel.Caption>
          <h3>First slide label</h3>
          <p>Nulla vitae elit libero, a pharetra augue mollis interdum.</p>
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item>
        {/* <ExampleCarouselImage text="Second slide" /> */}
        <img src="https://img.freepik.com/premium-vector/makeup-black-background-with-gold-stars_889056-184470.jpg" width={'100%'} height={'700px'} alt="" />
        <Carousel.Caption>
          <h3>Second slide label</h3>
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item>
        {/* <ExampleCarouselImage text="Third slide" /> */}
        <img src="https://img.freepik.com/premium-photo/cosmetics-background_977617-56050.jpg" width={'100%'} height={'700px'} alt="" />
        <Carousel.Caption>
          <h3>Third slide label</h3>
          <p>
            Praesent commodo cursus magna, vel scelerisque nisl consectetur.
          </p>
        </Carousel.Caption>
      </Carousel.Item>
    </Carousel>
      </section>
    </div>
  )
}

export default Landingpage