import { useEffect, useState } from "react";
import API from "../services/api";

function History() {

    const [history, setHistory] = useState([]);
    const [filtered, setFiltered] = useState([]);
    const [search, setSearch] = useState("");

    useEffect(() => {
        fetchHistory();
    }, []);

    const fetchHistory = async () => {

        try {

            const { data } = await API.get(
                "/resume/history"
            );

            setHistory(data);
            setFiltered(data);

        } catch (error) {

            console.log(error);
        }
    };

    useEffect(() => {

        const result = history.filter(item =>
            item.originalName
                .toLowerCase()
                .includes(search.toLowerCase())
        );

        setFiltered(result);

    }, [search, history]);

    return (

        <div className="container mx-auto p-8">

            <h1 className="text-4xl mb-5">
                Feedback History
            </h1>

            <input
                type="text"
                placeholder="Search Resume"
                className="border p-3 w-full mb-5"
                onChange={(e) =>
                    setSearch(e.target.value)
                }
            />

            {
                filtered.map(item => (

                    <div
                        key={item._id}
                        className="bg-white shadow p-5 mb-5 rounded"
                    >

                        <h2 className="font-bold">
                            {item.originalName}
                        </h2>

                        <p>
                            Score: {item.score}%
                        </p>

                    </div>

                ))
            }

        </div>
    );
}

export default History;