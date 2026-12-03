import authors from "../data/authors";


export default function getAllAuthors() {
    return new Promise((resolve) => {
        resolve(authors);
    })
}

export function addAuthor(author) {
    const newAuthor = {
        ...author,
        id: Math.max(0, ...authors.map(({ id }) => id)) + 1,
    };

    authors.push(newAuthor);
    return newAuthor;
}
