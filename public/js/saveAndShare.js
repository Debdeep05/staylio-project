document.getElementById('shareBtn').addEventListener('click', async () => {
const shareData = {
 title: "<%= listing.title %>",
         text: "Check out this listing on Staylio!",
        url: window.location.href
};
if (navigator.share) {
            try {
             await navigator.share(shareData);
            } catch (err) {
                console.log("Share cancelled");
            }
        } else {
            navigator.clipboard.writeText(window.location.href);
            alert("Link copied to clipboard!");
        }
    });
    
    let saved = false;
    document.getElementById('saveBtn').addEventListener('click', () => {
        saved = !saved;
        const saveBtn = document.getElementById('saveBtn');
        if (saved) {
            saveBtn.innerHTML = `<i class="fa-solid fa-bookmark me-1"></i> Saved`;
            saveBtn.classList.add("active");
        } else {
            saveBtn.innerHTML = `<i class="fa-regular fa-bookmark me-1"></i> Save`;
            saveBtn.classList.remove("active");
        }
    });
