import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { addAuthor } from "../services/author.service";

export default function NewAuthor() {
    const navigate = useNavigate();
    const [form, setForm] = useState({
        name: "",
        yearBorn: "",
        country: "",
        technology: "",
        photo: "",
    });

    function handleChange(event) {
        const { name, value } = event.target;
        setForm((currentForm) => ({ ...currentForm, [name]: value }));
    }

    function handleSubmit(event) {
        event.preventDefault();
        addAuthor({
            ...form,
            yearBorn: Number(form.yearBorn),
            photo: form.photo.trim(),
        });
        navigate("/biblio/authors");
    }

    return (
        <div className="new-author">
            <h2>Ajouter un Auteur</h2>
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label htmlFor="name">Nom :</label>
                    <input type="text" id="name" name="name" value={form.name} onChange={handleChange} required />
                </div>
                <div className="form-group">
                    <label htmlFor="yearBorn">Année de naissance :</label>
                    <input type="number" id="yearBorn" name="yearBorn" value={form.yearBorn} onChange={handleChange} required />
                </div>
                <div className="form-group">
                    <label htmlFor="country">Pays :</label>
                    <input type="text" id="country" name="country" value={form.country} onChange={handleChange} required />
                </div>
                <div className="form-group">
                    <label htmlFor="technology">Technologie :</label>
                    <input type="text" id="technology" name="technology" value={form.technology} onChange={handleChange} required />
                </div>
                <div className="form-group">
                    <label htmlFor="photo">Photo (nom du fichier ) :</label>
                    <input type="text" id="photo" name="photo" value={form.photo} onChange={handleChange} />
                </div>
                <button type="submit">Ajouter</button>
            </form>
        </div>
    )
}