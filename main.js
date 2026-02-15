async function getProduct() {
    const list = document.createElement('div')
    list.classList.add('list')
    const loadingText = document.createElement('h1')
    loadingText.textContent = 'Идет загрузка...'
    loadingText.classList.add('loading')
    document.body.append(loadingText)

    try{
        let data = await fetch('https://jsonplaceholder.typicode.com/comments')
        let res = await data.json()
        document.body.removeChild(loadingText)
        console.log(res);
        res.forEach((item) => {
            let { name,email,body} = item
            let box = document.createElement('div')
            let h2 = document.createElement('h2')
            let a = document.createElement('a')
            let p = document.createElement('p')

            box.classList.add('box')
            h2.textContent = `Name: ${name}`
            p.textContent = `Comment: ${body}`
            a.href = `${email}`
            a.textContent = `Email: ${email}`

            box.append(h2,a,p)
            list.append(box) 
        });
        document.body.append(list)
    } catch (error){
        console.log(error);   
    }
}




getProduct()