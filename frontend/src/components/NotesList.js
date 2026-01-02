import React, { Component } from 'react'
import axios from 'axios';
import {Link} from 'react-router-dom';
import {format} from 'timeago.js';
 
export default class NotesList extends Component {
  
  state = {
    notes: []
  }

  async componentDidMount() {
this.getNotes();
  }

  async getNotes() {
        const res = await axios.get('http://localhost:5000/api/notes');
    this.setState({notes: res.data});
  }

  deleteNote = async (id) => {
    const res = await axios.delete('http://localhost:5000/api/notes/' + id);
    this.getNotes();
  }
  
  render() {
    return (
      <div class="row">
        {
          this.state.notes.map(note => (
            <div className="col-md-4 p-2" key={note._id}> 
              <div className="card" >
                <div className="card-header d-flex justify-content-between">
                  <h3>{note.title}</h3>
                  <Link className="btn btn-warning" to={"/edit/"+note._id}>Edit</Link>
                </div>
                <div className="card-body">
                  <p>{note.content}</p>
                  <p>{note.author}</p>
                  <p>{format(note.date)}</p>
                </div>

                <div className="card-footer">
                  <button className="btn btn-danger" onClick={() => this.deleteNote(note._id)}>
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))
        }
      </div>
    )
  }
}
