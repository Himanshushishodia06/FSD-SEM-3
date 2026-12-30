import { useEffect, useMemo, useState } from 'react';

const emptyForm = {
  name: '',
  email: '',
  age: '',
  course: '',
  rollNumber: '',
};

const fields = [
  { name: 'name', label: 'Full name', placeholder: 'e.g. Maya Chen' },
  { name: 'email', label: 'Email address', placeholder: 'maya@school.edu', type: 'email' },
  { name: 'rollNumber', label: 'Roll number', placeholder: 'e.g. ST-2026-014' },
  { name: 'age', label: 'Age', placeholder: '18', type: 'number', min: 1 },
  { name: 'course', label: 'Course', placeholder: 'e.g. Computer Science' },
];

function App() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState('');
  const [notice, setNotice] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  async function loadStudents() {
    setLoading(true);
    try {
      const response = await fetch('/api/students');
      const result = await response.json();
      if (!response.ok) {
        throw new Error(result.error || 'Could not load students.');
      }
      setStudents(result);
    } catch (error) {
      setNotice({ type: 'error', text: error.message });
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadStudents();
  }, []);

  const filteredStudents = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return students;
    return students.filter((student) =>
      [student.name, student.email, student.course, student.rollNumber]
        .join(' ')
        .toLowerCase()
        .includes(query),
    );
  }, [search, students]);

  function resetForm() {
    setForm(emptyForm);
    setEditingId(null);
  }

  function beginEdit(student) {
    setForm({
      name: student.name,
      email: student.email,
      age: String(student.age),
      course: student.course,
      rollNumber: student.rollNumber,
    });
    setEditingId(student._id);
    setNotice(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setSaving(true);
    setNotice(null);

    const payload = { ...form, age: Number(form.age) };
    const isEditing = Boolean(editingId);

    try {
      const response = await fetch(
        isEditing ? `/api/students/${editingId}` : '/api/students',
        {
          method: isEditing ? 'PUT' : 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        },
      );
      const result = await response.json();
      if (!response.ok) {
        throw new Error(result.error || 'Could not save this student.');
      }

      resetForm();
      setNotice({
        type: 'success',
        text: isEditing ? 'Student details updated.' : 'Student added to the directory.',
      });
      await loadStudents();
    } catch (error) {
      setNotice({ type: 'error', text: error.message });
    } finally {
      setSaving(false);
    }
  }

  async function removeStudent(student) {
    const confirmed = window.confirm(`Remove ${student.name} from the directory?`);
    if (!confirmed) return;

    try {
      const response = await fetch(`/api/students/${student._id}`, {
        method: 'DELETE',
      });
      const result = await response.json();
      if (!response.ok) {
        throw new Error(result.error || 'Could not delete this student.');
      }
      setNotice({ type: 'success', text: `${student.name} was removed.` });
      await loadStudents();
      if (editingId === student._id) resetForm();
    } catch (error) {
      setNotice({ type: 'error', text: error.message });
    }
  }

  const courseCount = new Set(students.map((student) => student.course)).size;

  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="brand" href="/" aria-label="Campusdesk home">
          <span className="brand-mark">C</span>
          <span>campusdesk</span>
        </a>
        <div className="topbar-right">
          <span className="term-label">STUDENT DIRECTORY</span>
          <span className="avatar" aria-label="Administrator">AD</span>
        </div>
      </header>

      <main className="page-content">
        <section className="page-heading">
          <div>
            <p className="eyebrow">ACADEMIC SERVICES / RECORDS</p>
            <h1>Student management</h1>
            <p className="subheading">Keep your student directory organized and up to date.</p>
          </div>
          <div className="academic-chip"><span className="live-dot" /> Academic year 2025–26</div>
        </section>

        {notice && (
          <div className={`notice ${notice.type}`} role="status">
            <span>{notice.type === 'success' ? '✓' : '!'}</span>
            {notice.text}
            <button type="button" onClick={() => setNotice(null)} aria-label="Dismiss message">×</button>
          </div>
        )}

        <section className="metrics" aria-label="Student summary">
          <article className="metric-card">
            <span className="metric-icon indigo">▤</span>
            <div><p>Total students</p><strong>{students.length}</strong></div>
            <span className="metric-caption">In directory</span>
          </article>
          <article className="metric-card">
            <span className="metric-icon mint">◈</span>
            <div><p>Active courses</p><strong>{courseCount}</strong></div>
            <span className="metric-caption">Across all records</span>
          </article>
          <article className="metric-card">
            <span className="metric-icon peach">✦</span>
            <div><p>Showing</p><strong>{filteredStudents.length}</strong></div>
            <span className="metric-caption">Matching students</span>
          </article>
        </section>

        <section className="workspace">
          <article className="panel directory-panel">
            <div className="panel-heading directory-heading">
              <div>
                <h2>Student directory</h2>
                <p>Browse and manage enrolled students.</p>
              </div>
              <label className="search-box">
                <span aria-hidden="true">⌕</span>
                <input
                  type="search"
                  placeholder="Search students..."
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  aria-label="Search students"
                />
              </label>
            </div>

            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>STUDENT</th>
                    <th>ROLL NO.</th>
                    <th>COURSE</th>
                    <th>AGE</th>
                    <th className="actions-heading">ACTIONS</th>
                  </tr>
                </thead>
                <tbody>
                  {loading ? (
                    <tr><td className="table-message" colSpan="5">Loading student records…</td></tr>
                  ) : filteredStudents.length === 0 ? (
                    <tr><td className="table-message" colSpan="5">
                      {students.length === 0 ? 'No students yet. Add the first student to get started.' : 'No students match your search.'}
                    </td></tr>
                  ) : filteredStudents.map((student) => (
                    <tr key={student._id}>
                      <td>
                        <div className="student-cell">
                          <span className="student-avatar">{student.name.split(/\s+/).slice(0, 2).map((part) => part[0]).join('').toUpperCase()}</span>
                          <span><strong>{student.name}</strong><small>{student.email}</small></span>
                        </div>
                      </td>
                      <td><span className="roll-pill">{student.rollNumber}</span></td>
                      <td>{student.course}</td>
                      <td>{student.age}</td>
                      <td>
                        <div className="row-actions">
                          <button type="button" className="icon-button" onClick={() => beginEdit(student)} aria-label={`Edit ${student.name}`} title="Edit">✎</button>
                          <button type="button" className="icon-button delete-button" onClick={() => removeStudent(student)} aria-label={`Delete ${student.name}`} title="Delete">⌫</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="table-footer">
              <span>{filteredStudents.length} {filteredStudents.length === 1 ? 'student' : 'students'}</span>
              <button type="button" className="text-button" onClick={loadStudents}>Refresh list ↻</button>
            </div>
          </article>

          <aside className="panel form-panel">
            <div className="panel-heading">
              <div className="form-title-icon">{editingId ? '✎' : '+'}</div>
              <div>
                <h2>{editingId ? 'Edit student' : 'Add a student'}</h2>
                <p>{editingId ? 'Update the student record.' : 'Enter details to create a record.'}</p>
              </div>
            </div>

            <form onSubmit={handleSubmit}>
              {fields.map((field) => (
                <label className="field" key={field.name}>
                  <span>{field.label}<i aria-hidden="true"> *</i></span>
                  <input
                    required
                    min={field.min}
                    type={field.type || 'text'}
                    name={field.name}
                    placeholder={field.placeholder}
                    value={form[field.name]}
                    onChange={(event) => setForm({ ...form, [field.name]: event.target.value })}
                  />
                </label>
              ))}
              <div className="form-actions">
                {editingId && <button className="secondary-button" type="button" onClick={resetForm}>Cancel</button>}
                <button className="primary-button" type="submit" disabled={saving}>
                  {saving ? 'Saving…' : editingId ? 'Save changes' : 'Add student'}
                  {!saving && <span aria-hidden="true">→</span>}
                </button>
              </div>
            </form>
            <p className="form-footnote"><span>ⓘ</span> Fields marked with * are required.</p>
          </aside>
        </section>
        <footer className="page-footer">Campusdesk Student Management <span>•</span> Records stay in sync with your database.</footer>
      </main>
    </div>
  );
}

export default App;
