import React, { Component } from 'react'
import axios from 'axios';

export default class CreateUser extends Component {

  state = {
    users: [],
    username: ''
  }

  async componentDidMount() {
    this.getUsers();
    console.log(this.state.users);
  }

  getUsers = async () => {
    const res = await axios.get('http://localhost:5000/api/users');
    this.setState({ users: res.data });
  }

  onChangeUsername = (event) => {
    this.setState({
      username: event.target.value
    });
  }

  deleteUser = async (id) => {
    await axios.delete('http://localhost:5000/api/users/' + id);
    this.getUsers();
  }

  onSubmit = async event => {
    event.preventDefault();

    await axios.post('http://localhost:5000/api/users/', {
      username: this.state.username
    });

    this.setState({ username: '' });
    this.getUsers();

  }

  render() {
    return (
      <div className="row">
        <div className="col-md-4">
          <div className="card card-body">
            <h3>New User</h3>
            <form onSubmit={this.onSubmit}>
              <div className="div form-group">
                <input type="text" className="form-control"
                  value={this.state.username} onChange={this.onChangeUsername} />
              </div>
              <button type="submit" className="btn btn-primary" disabled={this.state.username == '' || this.state.username.length < 3}>
                Save
              </button>
            </form>
          </div>
        </div>
        <div className="col-md-8">
          <ul className="list-group">
            {
              this.state.users.map(user => (
                <li className="list-group-item list-group-item-action"
                  key={user._id}
                  onDoubleClick={() => this.deleteUser(user._id)}>
                  {user.username}
                </li>)
              )
            }
          </ul>

        </div>
      </div>
    )
  }
}
