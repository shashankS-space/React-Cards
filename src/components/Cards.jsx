import React from 'react';
import {Bookmark} from 'lucide-react';
const Cards = (props) => {
  return (
    <>
      <div className="parent">
        <div className="card">

          <div className="top">
            <img src={props.brandLogo} />
            <button>Save <Bookmark size={18}/></button>
          </div>

          <div className="middle">
            <h3>{props.name} <span>{props.datePosted}</span></h3>
            <h2>{props.post}</h2>
            <div className="tags">
              <h4>{props.tag1}</h4>
              <h4>{props.tag2}</h4>
            </div>
          </div>

          <div className="bottom">
            <div className="salary">
              <h3>{props.pay}</h3>
              <p>{props.location}</p>
            </div>
            <button>Apply now</button>
          </div>

        </div>
      </div>
    </>
  )
}

export default Cards
