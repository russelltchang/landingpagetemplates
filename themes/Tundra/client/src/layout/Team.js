import React from "react";
import { useInView } from "react-intersection-observer";
//images
import person1 from "/client/public/person1.png";
import person2 from "/client/public/person2.png";
import person3 from "/client/public/person3.png";

const Team = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.3,
  });

  return (
    <div id="team-section">
      <div id="team-container">
        <h1 id="teamHeader">Team</h1>
        <h2 id="teamSubheader">Meet our team of experts</h2>
        <div
          id="teamMembers"
          ref={ref}
          className={inView ? "fadeUp" : "invisible"}
        >
          <div className="teamMember">
            <img alt="Avatar" src={person1} loading="lazy"></img>
            <div className="teamMemberInfo">
              <p>Tarah Jordan</p>
              <p className="position">Founder</p>
            </div>
          </div>
          <div className="teamMember">
            <img alt="Avatar" src={person2} loading="lazy"></img>
            <div className="teamMemberInfo">
              <p>Tarah Jordan</p>
              <p className="position">Developer</p>
            </div>
          </div>
          <div className="teamMember">
            <img alt="Avatar" src={person3} loading="lazy"></img>
            <div className="teamMemberInfo">
              <p>Tarah Jordan</p>
              <p className="position">Designer</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Team;
