import authors from "../data/authors";


export default function getAllAuthors() {
    return new Promise((resolve) => {
        resolve(authors);
    })
}

export function addAuthor(author) {
    const nextId = authors.reduce(
        (highestId, currentAuthor) => Math.max(highestId, currentAuthor.id),
        0
    ) + 1;
    const newAuthor = {
        ...author,
        id: nextId,
    };

    authors.push(newAuthor);
    return newAuthor;
}
