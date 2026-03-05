const displayAvatar = document.getElementById("displayAvatar");
const displayName = document.getElementById("displayName");
const displayEmail = document.getElementById("displayEmail");
const displayDate = document.getElementById("displayDate");
const notificationArea = document.getElementById("notificationArea");
const profileForm = document.getElementById("profileForm");
const nameInput = document.getElementById("nameInput");
const errorName = document.getElementById("error-name");
const emailInput = document.getElementById("emailInput");
const errorEmail = document.getElementById("error-email");
const avatarInput = document.getElementById("avatarInput");
const errorAvatar = document.getElementById("error-avatar");
const bioInput = document.getElementById("bioInput");
const errorBio = document.getElementById("error-bio");
const resetBtn = document.getElementById("resetBtn");
const saveBtn = document.getElementById("saveBtn");

class UserProfile {
    constructor(name, email, avatar, bio) {
        this.name = name;
        this.email = email;
        this.avatar = avatar;
        this.bio = bio;
        this.id =Date.now();
    }
}

class App {
    // Call right away
    constructor(){
        profileForm.addEventListener('submit' , this._newProfile)
    }

    // create new profile
    _newProfile = (e) =>{
        e.preventDefault()
        const namevalue = nameInput.value.trim();
        const emailValue = emailInput.value.trim();
        const boiValue = bioInput.value.trim();
    }
}

const app = new App();