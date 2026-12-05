const cl = console.log;


const bookform = document.getElementById('bookform');
const bookname = document.getElementById('bookname');
const author = document.getElementById('author');
const pages = document.getElementById('pages');
const rating = document.getElementById('rating');
const submitbtn = document.getElementById('submit');
const updatebtn = document.getElementById('update');
const booklist = document.getElementById('books-list');
const title = document.querySelector('h3');


let DataArr = [{
    bookname: 'Rich Dad Poor Dad',
    author: 'Robert Kiosaki',
    pages: 200,
    rating: 5,
    bookid: 233
}];

function createtable(arr) {
    let result = ' ';
    DataArr.forEach(ele => {
        result += `<tr id="${ele.bookid}">
                            <td>${ele.bookname}</td>
                            <td>${ele.author}</td>
                            <td>${ele.pages}</td>
                            <td>${ele.rating}</td>
                            <td><button class="btn btn-sm btn-outline-primary" type="button" onclick="onEdit(this)">Edit</button></td>
                            <td><button class="btn btn-sm btn-outline-danger" type="button" onclick="onRemove(this)">Remove</button></td>
                        </tr>`
    });
    booklist.innerHTML = result;
}
createtable(DataArr);

function onEdit(ele) {
    let Edit_ID = ele.closest('tr').id;
    let Edit_Obj = DataArr.find(obj => obj.bookid == Edit_ID);
    bookname.value = Edit_Obj.bookname;
    author.value = Edit_Obj.author;
    pages.value = Edit_Obj.pages;
    rating.value = Edit_Obj.rating;
    bookform.setAttribute('edit-id', Edit_ID);
    title.innerText = "Update the Book";
    submitbtn.classList.add('d-none');
    updatebtn.classList.remove('d-none');
}

function OnUpdate() {
    let Update_id = bookform.getAttribute('edit-id');
    let Updated_Obj = {
        bookname: bookname.value,
        author: author.value,
        pages: pages.value,
        rating: rating.value,
        bookid: Update_id
    }
    // cl(Updated_Obj);
    let index = DataArr.findIndex(obj => Update_id == obj.bookid);
    DataArr[index] = Updated_Obj;

    bookform.reset();

    updatebtn.classList.add('d-none');
    submitbtn.classList.remove('d-none');
    title.innerText = "Add the Book";
    let Update_row = document.getElementById(Update_id);
    Update_row.innerHTML = `<td>${Updated_Obj.bookname}</td>
                    <td>${Updated_Obj.author}</td>
                    <td>${Updated_Obj.pages}</td>
                    <td>${Updated_Obj.rating}</td>
                    <td><button class="btn btn-sm btn-outline-primary" type="button" onclick="onEdit(this)">Edit</button></td>
                    <td><button class="btn btn-sm btn-outline-danger" type="button"  onclick="onRemove(this)"</button>Remove</td>`;
    bookform.reset();
}
const OnSubmitClick = (eve) => {
    eve.preventDefault();
    let NewObj = {
        bookname: bookname.value,
        author: author.value,
        pages: pages.value,
        rating: rating.value,
        bookid: crypto.randomUUID()
    }
    bookform.reset();
    DataArr.push(NewObj);
    // createtable(DataArr);
    let tr = document.createElement('tr');
    tr.id = NewObj.bookid;
    tr.innerHTML = `<td>${NewObj.bookname}</td>
                    <td>${NewObj.author}</td>
                    <td>${NewObj.pages}</td>
                    <td>${NewObj.rating}</td>
                    <td><button class="btn btn-sm btn-outline-primary" type="button" onclick="onEdit(this)">Edit</button></td>
                    <td><button class="btn btn-sm btn-outline-danger" type="button" onclick="onRemove(this)">Remove</button></td>`
    booklist.append(tr);

}

function onRemove(ele) {
    let remove_id = ele.closest('tr').id;
    Swal.fire({
        title: "Are you sure?",
        text: "You won't be able to revert this!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Yes, delete it!"
    }).then((result) => {
        if (result.isConfirmed){
            let index = DataArr.findIndex(obj => obj.bookid == remove_id);
            DataArr.splice(index, 1);
            let tr = document.getElementById(remove_id);
            tr.remove();    
            Swal.fire({
            title: "Deleted!",
            text: "Your file has been deleted.",
            icon: "success"
        })
        }
    bookform.reset();
    });
}




bookform.addEventListener('submit', OnSubmitClick);
updatebtn.addEventListener('click', OnUpdate);

