

// import React from 'react';
// import ReactDOM from 'react-dom';

// class Customer extends React.Component {
//   render() {
//     return <h2>I am from {this.props.city}!</h2>;
//   }
// }

// class Customer2 extends React.Component {
//   render() {
//     return <h2>I am from {this.props.city}!</h2>;
//   }
// }



// class Details extends React.Component {
//   render() {
//     return (
//       <div>
//       <h1>Hello</h1>
//       <Customer city="Chennai" />
//       <Customer2 city="mumbai" />
//       </div>
//     );
//   }
// }

// ReactDOM.render(<Details />, document.getElementById('root'));



import React from 'react';
import ReactDOM from 'react-dom';

class Customer extends React.Component {
  render() {
    return <h2>I am from {this.props.Details.city}!</h2>;
  }
}

class Details extends React.Component {
  render() {
    const CustomerInfo={city:'mumbai',Country:'India'}
    return (
      <div>
      <h1>Hello</h1>
      <Customer Details={CustomerInfo} />
      
      </div>
    );
  }
}

ReactDOM.render(<Details />, document.getElementById('root'));