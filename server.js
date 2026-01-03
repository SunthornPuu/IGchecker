const express = require("express");
const app = express();
app.use(express.json());
const port = 3000;

function bsearch(item, array) {
    let low = 0;
    let high = array.length - 1;
    while (low <= high) {
        let mid = Math.floor((low + high) / 2);
        if (array[mid] === item) {
            return true;
        } else if (array[mid] < item) {
            low = mid + 1;
        } else {
            high = mid - 1;
        }
    }
    return false;
}

function getNonfollowers(follower, following) {
    follower.sort();
    following.sort();
    let result = [];
    for (let i of following) {
        if (!bsearch(i, follower)) {
            result.push(i);
        }
    }
    return result;
}

app.post("/check", (req, res) => {
    console.log(req.body);
    let data = req.body;
    let follower = [];
    for (let i of data.follower) {
        follower.push(i.string_list_data.value);
    }
    let following = [];
    for (let i of data.following) {
        following.push(i.string_list_data.value);
    }
    let result = getNonfollowers(follower, following);
    res.send(result.join(", "));
});

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`);
});
