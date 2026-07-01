import {createClient} from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm';

const submit = document.getElementById("submit");
const revise = document.getElementById("revise");
const name = document.getElementById("name");

const SUPABASE_URL = "https://mfywxdvygfgkhqhqcvef.supabase.co";
const SUPABASE_KEY = "sb_publishable_fTYp8h-978FY6scvwziopg_vM-1zSS6";
export const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

const NAMELIST = [
    "d41d61bc397cf131e517081c6c5f881afd79ea8f8495476c4f34eb45e2971410",
    "741601014ffd8fc693c99971b2f1d52cc35c43e3abff684a43c24edff8d7a952",
    "7687ef9a6182d694f44a0e8d296e3c369a1769e0933b99624b8623fd9db12321",
    "bc853a27a54583cb2ba68baea1ac86755cf897089f6c7bfddda524cb47ca8228",
    "f539bb67259d13006f7317beb65216d2827042ee33fb595dafd17bc47338d3bf",
    "8817f8c439e1de6c459c1a9480d19d61064531b1b8e786fdefadf205dc4d59d4",
    "3d955ec3d6f484ffeb907fab617dc4f33ba851f401cd88264504dd25f0ff0cb5",
    "a48368f0c808c35a94a2659976e56f1c5cda4309326364f17d9cc116e9a6a6eb",
    "f173f8834f39716f13520e5ae28c2941e9cb37a9eacb2bc4db7b4268f3ad9a5c",
    "fd1af23b40eab74f380bc04ae353ef1a4e5185beb3b2a7ddbb7f6dfc6d870d61",
    "ddff4eef379ff43f93d50774b9930bd76cf56a5e49b39c0347b7776dcb4b790c",
    "8187f4c5be29c818de3f53c68ab5cf6b5adbced5738f882cac7e99b60d8121cc",
    "3ccbfd6606e133a099793481f91fb2a98f70db96de31b5b120ac177b8c35baf1",
    "07ea3a859dc71655e67dbc200cc72f1dac08a1e02dbeb9935b1780f8405d8d66",
    "365a9487c51eeb03bf6e0d554324037b6e9767ad4b3ad8c53189ccbf6aea1d63",
    "eb2454fb3b7f4effaa3829683d2a28b0774e854ca1e23ccefdd31bab63b6a368",
    "36f53c669719c2871088aa2106a4034020d0377ce5f9d3cda57a5f705e615672",
    "c56208857376e70c55a254c7ca1c886cc3e889e9cb52a75e37f51aab7dfb9370",
    "565f1dc008d8d2e18997a1c0bdab7f11a6d800613b784a25250fa5ca69953a86",
    "2612ce726d9afa04c5e192d2ae4c67f5d0b28156b9ab78797ee13a0dae4b1c88",
    "562777308f041982209de0a242dd9f702e334dfd214b35d6f829cbb9e0e5c880",
    "9ea216dd5cb73be7643655561949e96df0997110134ffa9ed7579c781ef8b97b",
    "d266b6c6d2cce13f2248f28c316003ce124fe0f525e4c6f851d707f30d1169ed",
    "37afdbc7b3d6270daffae1277967fc84e531efe6c6bd0739493fb2e1b79469cc",
    "bffdb11c84eb782e0c9ec806ed0da5b9e623d1204f0ad50f4d80afda0a8659a3",
    "7da402d8a35cfa5ccecbd64187e027ad7ffc64c3366a47f52450a80395028e37",
    "648fa4efe0e81e7151f9cc66dc324d199793e77a2311441a7e22a241e92a0e10",
    "9f92289fc976bf4da260c789a69f98dcc11ec8b648e91da4427334719820210c",
    "afd7a08089ab6a6e0a8b2209f986c723966dff8ceb4dd52697327c2a638f264d",
    "15b1876d60c2a44d2ab1725c7d0fed944c4af85c9ec0a4981ab24897d2074d77",
    "93c3733bbfd8b7c9f6732396b75b3a813f380f3bb229416f0a041462cc35a00a",
    "74bf95ccb21fe416d23dd2ccd568d63531fe29ac166baa0b7268564af2cd3b9e",
    "32d62769fae3b3f4210f8a484f7c51638176b5fae2eadee6c6286146d519554c",
    "dfb2284a6a87837bbec4d331f482a8131b8757b8e5e150b749b0fd4c097b9bad",
];

async function sha256(text) {
    const buffer = new TextEncoder().encode(text);
    const hash = await crypto.subtle.digest(`SHA-256`, buffer);
    return Array.from(new Uint8Array(hash)).map(b => b.toString(16).padStart(2, "0")).join('');
}

submit.addEventListener("click", e => {
    let tName = name.value.trim();
    sha256(tName).then(async digest => {
        if (!NAMELIST.includes(digest)) {
            document.getElementById('nameErr').textContent = `${tName} 不是一班同学的姓名！`;
            return;
        }
        document.getElementById('nameErr').textContent = '';

        const {data: data, error: error} = await supabase.from('vote').select('name').eq('name', digest);
        if (error) {
            document.getElementById('commonMsg').style.color = "red";
            document.getElementById('commonMsg').textContent = error.message;
        } else {
            document.getElementById('commonMsg').textContent = '';
            if (!data || !data[0]) {
                const {error: error} = await supabase.from('vote').insert([{
                    name: digest,
                    dine: parseInt(document.querySelector('input[name="dine"]:checked').value),
                    date: parseInt(document.querySelector('input[name="date"]:checked').value)
                }]);
                if (error) {
                    document.getElementById('commonMsg').style.color = "red";
                    document.getElementById('commonMsg').textContent = error.message;
                } else {
                    const dine = ['中餐', '火锅', '都行'], date = ['7 月 5 日', '7 月 6 日', '都行'];
                    document.getElementById('commonMsg').style.color = "green";
                    document.getElementById('commonMsg').textContent = `投票成功，选择的餐种为：${dine[parseInt(document.querySelector('input[name="dine"]:checked').value)]}，日期为：${date[parseInt(document.querySelector('input[name="date"]:checked').value)]}`;
                }
            } else {
                document.getElementById('commonMsg').style.color = "red";
                document.getElementById('commonMsg').textContent = '不可重复提交！请按“更新选项”！';
            }
        }
    });
});
revise.addEventListener("click", e => {
    let tName = name.value.trim();
    sha256(tName).then(async digest => {
        if (!NAMELIST.includes(digest)) {
            document.getElementById('nameErr').textContent = `${tName} 不是一班同学的姓名！`;
            return;
        }
        document.getElementById('nameErr').textContent = '';
        const {data: data, error: error} = await supabase.from('vote').select('name').eq('name', digest);
        if (error) {
            document.getElementById('commonMsg').style.color = "red";
            document.getElementById('commonMsg').textContent = error.message;
        } else {
            document.getElementById('commonMsg').textContent = '';
            if (!data || !data[0]) {
                document.getElementById('commonMsg').style.color = "red";
                document.getElementById('commonMsg').textContent = '还未提交过投票，请先提交一次！';
            } else {
                const dine = ['中餐', '火锅', '都行'], date = ['7 月 5 日', '7 月 6 日', '都行'];
                const {data: data} = await supabase.from('vote').select('dine, date').eq('name', digest);
                const { error: error } = await supabase.from('vote').update({
                    dine: parseInt(document.querySelector('input[name="dine"]:checked').value),
                    date: parseInt(document.querySelector('input[name="date"]:checked').value),
                }).eq('name', digest);
                if (error) {
                    document.getElementById('commonMsg').style.color = "red";
                    document.getElementById('commonMsg').textContent = error.message;
                } else {
                    document.getElementById('commonMsg').style.color = "green";
                    document.getElementById('commonMsg').textContent = `原先的选择为：${dine[parseInt(data[0].dine)]}、${date[parseInt(data[0].date)]}；现已更新为：${dine[parseInt(document.querySelector('input[name="dine"]:checked').value)]}、${date[parseInt(document.querySelector('input[name="date"]:checked').value)]}！`;
                }
            }
        }
    })
});
