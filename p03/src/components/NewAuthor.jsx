export default function NewAuthor() {
    return (
        <div className="new-author">
            <h2>Ajouter un Auteur</h2>
            <form>
                <div className="form-group">
                    <label htmlFor="name">Nom :</label>
                    <input type="text" id="name" name="name" />
                </div>
                <div className="form-group">
                    <label htmlFor="yearBorn">Année de naissance :</label>
                    <input type="number" id="yearBorn" name="yearBorn" />
                </div>
                <div className="form-group">
                    <label htmlFor="country">Pays :</label>
                    <input type="text" id="country" name="country" />
                </div>
                <div className="form-group">
                    <label htmlFor="technology">Technologie :</label>
                    <input type="text" id="technology" name="technology" />
                </div>
                <div className="form-group">
                    <label htmlFor="photo">Photo :</label>
                    <input type="text" id="photo" name="photo" />
                </div>
                <button type="submit">Ajouter</button>
            </form>
        </div>
    )
}