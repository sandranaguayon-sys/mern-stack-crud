import React, { Component } from 'react';
import axios from 'axios';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { withRouter } from '../utils/withRouter';

class CreateNote extends Component {

  state = {
    users: [],
    userSelected: '',
    title: '',
    content: '',
    date: new Date(),
    editing: false,
    _id: null
  }

  async componentDidMount() {
    const res = await axios.get('http://localhost:5000/api/users');
    this.setState({
      users: res.data.map(user => user.username),
      userSelected: res.data[0].username
    });


    if (this.props.params.id) {
      const formData = await axios.get('http://localhost:5000/api/notes/' + this.props.params.id);

      console.log(this.props.params.id);
      this.setState({ 
        editing: true, 
        _id: this.props.params.id,
        title: formData.data.title,
        content: formData.data.content,
        date: new Date(formData.data.date),
        userSelected: formData.data.author
      });
     
    }

  }

  onInputChange = event => {
    this.setState({
      [event.target.name]: event.target.value
    });
  }

  onChangeDate = date => {
    this.setState({date});
  }

  onSubmit = async (event) => {
    event.preventDefault();

    const newNote = {
      title: this.state.title,
      content: this.state.content,
      date: this.state.date,
      author: this.state.userSelected
    }

    var res = [];

    if(this.state.editing) {
      res = await axios.put('http://localhost:5000/api/notes/' + this.state._id, newNote);

    } else {
      res = await axios.post('http://localhost:5000/api/notes', newNote);

    }
        console.log(res);

    if(res.status == 200 & res.statusText == 'OK') {
      window.location.href = '/';
    }
    
  }

  
  render() {
    return (
      <div className="col-md-6 offset-md-3">
        <div className="card card-body">
          <h4>Create note</h4>
          <form onSubmit={this.onSubmit}>

            {/* SELECT USER */}
            <div className="form-group pt-3">
              <select className="form-control" name="userSelected"
              value={this.state.userSelected}
              onChange={this.onInputChange}>
                {
                  this.state.users.map(user => 
                  <option key={user} value={user}>
                    {user}
                  </option>)
                }

              </select>
            </div>

            <div className="form-group pt-3">
              <input type="text" className="form-control" placeholder="Title" 
              name="title" 
              value={this.state.title}
              onChange={this.onInputChange}
              required />
            </div>

            <div className="form-group pt-3">
              <textarea name="content" className="form-control"
              placeholder="Content" 
              value={this.state.content}
              onChange={this.onInputChange}
              required>

              </textarea>
            </div>

            <div className="form-group pt-3">
              <DatePicker className="form-control" 
              selected={this.state.date}
              onChange={this.onChangeDate} />
            </div>

            <button type="submit" className="btn btn-primary mt-3">Save</button>
          </form>
        </div>
      </div>
    )
  }
}

export default withRouter(CreateNote);