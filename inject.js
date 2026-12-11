const s=document.createElement("style");
s.textContent=`
    body{min-height:120vh;margin:0;}
    .b{
        user-select: none;
        background: orange;
        filter: drop-shadow(2px 2px 4px rgb(40,40,0));
        text-align: center;
        align-content: center;
        text-decoration: none;
        font-family: "Nunito", sans-serif, system-ui;
        color:black;
        font-size: 2vw;
        border-radius: 0.5em;
        transition: transform 0.5s ease;
        padding: 20px;
    }
    .row{
        display: flex;
        z-index:999;
        gap:15px;
        margin:5px;
        top:20px;
        position:sticky;
        align-content:center;
    }
    .content{
        width:max-content;
        position:absolute;
        align-items:center;
        flex-direction:column;
        display:flex;
        left:50%;
        transform:translateX(-50%);
    }
    body{
        background:linear-gradient(20deg, rgb(132, 179, 226) 50%, rgb(0, 247, 255) 100%);
    }
`;
st=document.createElement("link")
st.rel="stylesheet"
st.href="https://fonts.googleapis.com/css2?family=Nunito:wght@700&display=swap"
document.head.appendChild(st)
document.head.appendChild(s);
document.body.insertAdjacentHTML("afterbegin",`
    <div class="row">
        <a class="b" href="/index.html">Home</a>
        <a class="b" href="/lipsync/index.html">Lip-Sync</a>
        <a class="b" href="/list/index.html">GD List</a>
        <a class="b" href="/list/addlevels.html">GD List Submissions</a>
        <a class="b" href="/video/index.html">Videos</a>
        <a class="b" href="/stellar/index.html">StellarChat</a>
    </div>
`);