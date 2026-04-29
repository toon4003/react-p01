import { useState, useEffect } from "react";

const useFetch = (url) => {

    const [data, setData] = useState(null);
    const [isPending, setIsPending] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const abortController = new AbortController();
        // setTimeout will run after 1 second; for simulating apis for loading data
        // not doing this in real app
        setTimeout(() => {
            fetch(url, { signal: abortController.signal }).then(res => {
                // make data to json response; get data from apis
                console.log(res)
                if (!res.ok) {
                    // throw error
                    throw Error('could not fetch the data for that resource');
                }
                return res.json();

            })
                // manage data after get from apis;
                // it's ok that local `data` here cause it's not directly call global `data` var
                .then(data => {

                    setData(data);
                    setIsPending(false);

                })
                .catch(err => {

                    if (err.name === "AbortError") {
                        console.log("abort error message " + err.message);
                    } else {
                        // console.log(err.message);
                        setError(err.message);
                        // if have data or error then set `isPending` to false; for no show `loading...`
                        setIsPending(false);
                    }
                })
        }, 1000);
        // empty list make it run only once; 
        // set url means whatever url changes it will re-run this function.

        return () => abortController.abort();
    }, [url]);

    return { data, isPending, error };
}

export default useFetch;