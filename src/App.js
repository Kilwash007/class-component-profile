import React, { Component } from "react";

class App extends Component {
  constructor() {
    super();
    this.state = {
      person: {
        fullName: "Joshua Kilwanda",
        bio: "CTO & Co-Founder at Roadrims, passionate about logistics and fintech innovation.",
        imgSrc: "https://images.app.goo.gl/uLVYKcYHFDasNKXa8", // Replace with a real image URL if you want
        profession: "Software Engineer",
      },
      shows: false,
      timeSinceMounted: 0,
    };
  }

  toggleProfile = () => {
    this.setState((prevState) => ({
      shows: !prevState.shows,
    }));
  };

  componentDidMount() {
    this.timer = setInterval(() => {
      this.setState((prevState) => ({
        timeSinceMounted: prevState.timeSinceMounted + 1,
      }));
    }, 1000);
  }

  componentWillUnmount() {
    clearInterval(this.timer);
  }

  render() {
    const { person, shows, timeSinceMounted } = this.state;

    return (
      <div style={styles.container}>
        <h2>React Class Component Profile</h2>
        <button onClick={this.toggleProfile} style={styles.button}>
          {shows ? "Hide Profile" : "Show Profile"}
        </button>

        {shows && (
          <div style={styles.card}>
            <img src={person.imgSrc} alt="profile" style={styles.image} />
            <h3>{person.fullName}</h3>
            <p>
              <strong>Profession:</strong> {person.profession}
            </p>
            <p>
              <strong>Bio:</strong> {person.bio}
            </p>
          </div>
        )}

        <p>Component mounted since: {timeSinceMounted} second(s)</p>
      </div>
    );
  }
}

const styles = {
  container: {
    textAlign: "center",
    marginTop: "2rem",
    fontFamily: "Arial",
  },
  button: {
    padding: "10px 20px",
    marginBottom: "20px",
    cursor: "pointer",
    fontSize: "16px",
  },
  card: {
    border: "1px solid #ddd",
    padding: "20px",
    display: "inline-block",
    borderRadius: "8px",
    boxShadow: "0 0 10px rgba(0,0,0,0.2)",
    backgroundColor: "#f9f9f9",
  },
  image: {
    width: "150px",
    height: "150px",
    borderRadius: "50%",
    objectFit: "cover",
    marginBottom: "10px",
  },
};

export default App;
