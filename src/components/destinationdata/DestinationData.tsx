


import React, { Component } from "react";

import "../destination/Destination.css";

interface DestinationDataProps {
    heading: string;
    className: string;
    text: string;
    img1: string;
    img2: string;
}

class DestinationData extends Component<DestinationDataProps> {
    render() {
        return (
            <div className={this.props.className}>
                <div className="des-text">
                    <h2>{this.props.heading}</h2>
                    <p>{this.props.text}</p>
                </div>
                <div className="image">
                    <img src={this.props.img1} alt="img" />
                    <img src={this.props.img2} alt="img" />
                </div>
            </div>
        );
    }
}

export default DestinationData;
