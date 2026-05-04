class Comments {

    constructor(db) {
        this.db = db;
    }

    async createMessage(name, message) {
        const query = 'INSERT INTO comments (name, message) VALUES ($1, $2) RETURNING *';
        const values = [name, message];

        const result = await this.db.query(query, values);

        return result.rows[0];
    }

    async getAllMessages() {
        const query = 'SELECT * FROM comments';

        const result = await this.db.query(query);

        return result.rows;
    }
}

export default Comments;