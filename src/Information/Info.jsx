import React from 'react'
import './Info.css';

function Info() {
  return (
    <div className='news-soon'>
      <div className='news'>
      <h3>NEWS</h3>
      <div>
        <h5> "Avatar 3" First Look Released! January 2025</h5>
        <p>Exciting News for Avatar Fans! The first official look at James Cameron's Avatar 3 has finally been revealed. The sequel to the record-breaking Avatar: The Way of Water is set to continue the epic saga on Pandora. The new teaser images show stunning underwater scenes and the return of beloved characters. Fans can’t wait to see how the story unfolds with the film’s release slated for December 2025.</p>
      </div>
      <div>
        <h5>"Mission: Impossible 8" Wraps Filming January 2025</h5>
        <p>Mission Complete… Almost! Filming for Mission: Impossible 8 has officially wrapped after an intense few months of action-packed sequences and stunts 
            <br />Look for Mission: Impossible 8 to hit theaters in July 2025.
       </p>
      </div>
      <div>
        <h3>"More Exciting Updates"</h3>
        <p>
            <ul>
                <li>The Flash 2 Officially Announced – Sequel to the 2023 superhero hit in development!</li>
                <li>Deadpool 3 Trailer Debuts: Fans go wild for the return of Wolverine alongside Deadpool.</li>
                <li>Dune: Part Two New Posters Revealed: Awaiting its release in November 2025.</li>
                <li>Jumanji 4 in the Works: The Rock and Kevin Hart to return for another adventure.</li>
            </ul>
        </p>
      </div>
      </div>

      <div className='soon'>
        <h3>COMMING SOON!</h3>
        <div>
            <h5>Superman Legacy</h5>
            <div className='soon-flex'>
            <div><img src="https://assets.mycast.io/posters/james-gunn-s-superman-legacy-2025-fan-casting-poster-296345-large.jpg?1678176570" alt="superman" style={{width:100,height:100}} /></div>
            <div className='para-img'>Superman: Legacy is an upcoming superhero film that is set to be released as part of the new direction for the DC Universe (DCU) under the leadership of James Gunn and Peter Safran.</div>
            </div>
        </div>
        <div>
            <h5>Fantastic Four</h5>
            <div className='soon-flex'>
            <div> <img src="https://th.bing.com/th/id/OIP.Er5lAyUbi4YwJ8pEN8J-GQHaKj?rs=1&pid=ImgDetMain" alt="fantastic4" style={{width:100,height:100}} /></div>
            <div className='para-img'>The Fantastic Four movie is set to be released in 2025 as part of Marvel Studios' next phase of the Marvel Cinematic Universe (MCU). </div>
            </div>
        </div>
      </div>
    </div>
  )
}

export default Info
