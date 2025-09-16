import React, { Component } from 'react';

class Graph extends Component {
    state = {};
  
    renderLines() {
        return Array(10).fill(null).map((el, i) => (
            <Line 
                left={i * 10} 
                key={i}
            />
        ));
    }
  
    renderBars() {
        const { data } = this.props;
        
        return data.map((data) => {
            return (
            <Bar 
                key={data.dataLabel}
                value={data.dataValue}
            />
            )
        });
    }
  
    render() {
        return (
            <div className="graph-wrapper">
                <div className="graph-label"> { this.props.graphTitle } </div>
                <div className="graph">
                    <BarTextContent data={this.props.data} />
                    <div className="bar-lines-container">
                        <div className="lines">
                            { this.renderLines() }
                        </div>
                        <div className="bars">
                            { this.renderBars() }
                        </div>
                    </div>
                    <div style={{ width: '20%' }} />
                    <Markers />      
                </div>
            </div>
        )
    }
}
  
const Markers = () => {
    const markerArr = Array(11).fill(null);

    return (
        <div className="markers">
        {
            markerArr.map((el, i) => (
                <span className="marker" style={{ left: `${i * 10}%` }}>
                    { i }
                </span>
            ))
        }
        </div>
    );
}
  
const Bar = ({ value }) => {
    return (
        <div className="bar" style={{ width: `${value * 10}%` }} />
    );
}
  
const BarTextContent = ({ data }) => {
    return (
        <div className="bar-text-content">
        {
            data.map((data) => (
            <div className="text">
                {data.dataLabel }
            </div>
            ))
        }
        </div>
    );
}
  
const Line = ({ left }) => {
    return (
        <div 
            className="line" 
            style={{ left: `${left}%` }} 
        />
    );
}

export default Graph;
