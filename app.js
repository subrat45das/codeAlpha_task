document.addEventListener('DOMContentLoaded', function() {
  const postInput = document.getElementById('post-input');
  const postBtn = document.getElementById('post-btn');
  const postsList = document.getElementById('posts-list');
  const usernameInput = document.getElementById('username-input');
  const setUsernameBtn = document.getElementById('set-username-btn');
  const currentUserDisplay = document.getElementById('current-user');
  const avatarUpload = document.getElementById('avatar-upload');
  const profileAvatar = document.getElementById('profile-avatar');
  const postImageUpload = document.getElementById('post-image-upload');

  let currentUser = 'Guest';
  let currentUserAvatar = 'https://via.placeholder.com/50';
  let following = new Set();

  setUsernameBtn.addEventListener('click', function() {
    const username = usernameInput.value.trim();
    if (username) {
      currentUser = username;
      currentUserDisplay.textContent = `Current User: ${currentUser}`;
      usernameInput.value = '';
    }
  });

  avatarUpload.addEventListener('change', function(event) {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = function(e) {
        currentUserAvatar = e.target.result;
        profileAvatar.src = currentUserAvatar;
      };
      reader.readAsDataURL(file);
    }
  });

  postBtn.addEventListener('click', function() {
    const postText = postInput.value.trim();
    const postImageFile = postImageUpload.files[0];
    if (postText || postImageFile) {
      if (postImageFile) {
        const reader = new FileReader();
        reader.onload = function(e) {
          addPost(postText, currentUser, currentUserAvatar, e.target.result);
        };
        reader.readAsDataURL(postImageFile);
      } else {
        addPost(postText, currentUser, currentUserAvatar, null);
      }
      postInput.value = '';
      postImageUpload.value = '';
    }
  });

  function addPost(text, author, authorAvatar, imageSrc) {
    const postDiv = document.createElement('div');
    postDiv.className = 'post';

    const authorDiv = document.createElement('div');
    authorDiv.className = 'post-author';

    const avatarImg = document.createElement('img');
    avatarImg.src = authorAvatar;
    avatarImg.alt = 'Avatar';
    avatarImg.style.width = '30px';
    avatarImg.style.height = '30px';
    avatarImg.style.borderRadius = '50%';
    avatarImg.style.marginRight = '0.5rem';
    avatarImg.style.verticalAlign = 'middle';

    const authorName = document.createElement('span');
    authorName.textContent = author;

    authorDiv.appendChild(avatarImg);
    authorDiv.appendChild(authorName);

    // Follow/unfollow button
    const followBtn = document.createElement('button');
    followBtn.textContent = following.has(author) ? 'Unfollow' : 'Follow';
    followBtn.style.marginLeft = '1rem';
    followBtn.addEventListener('click', function() {
      if (following.has(author)) {
        following.delete(author);
        followBtn.textContent = 'Follow';
      } else {
        following.add(author);
        followBtn.textContent = 'Unfollow';
      }
    });
    authorDiv.appendChild(followBtn);

    postDiv.appendChild(authorDiv);

    if (text) {
      const textDiv = document.createElement('div');
      textDiv.textContent = text;
      postDiv.appendChild(textDiv);
    }

    if (imageSrc) {
      const image = document.createElement('img');
      image.src = imageSrc;
      image.alt = 'Post Image';
      image.style.maxWidth = '100%';
      image.style.marginTop = '0.5rem';
      postDiv.appendChild(image);
    }

    const actionsDiv = document.createElement('div');
    actionsDiv.className = 'post-actions';

    const likeBtn = document.createElement('button');
    likeBtn.className = 'like-btn';
    likeBtn.textContent = 'Like (0)';
    let likeCount = 0;
    likeBtn.addEventListener('click', function() {
      likeCount++;
      likeBtn.textContent = `Like (${likeCount})`;
    });
    actionsDiv.appendChild(likeBtn);

    postDiv.appendChild(actionsDiv);

    const commentSection = document.createElement('div');
    commentSection.className = 'comment-section';

    const commentInput = document.createElement('input');
    commentInput.className = 'comment-input';
    commentInput.type = 'text';
    commentInput.placeholder = 'Add a comment...';
    commentSection.appendChild(commentInput);

    const commentBtn = document.createElement('button');
    commentBtn.className = 'comment-btn';
    commentBtn.textContent = 'Comment';
    commentSection.appendChild(commentBtn);

    const commentsList = document.createElement('div');
    commentsList.className = 'comments-list';
    commentSection.appendChild(commentsList);

    commentBtn.addEventListener('click', function() {
      const commentText = commentInput.value.trim();
      if (commentText) {
        const commentDiv = document.createElement('div');
        commentDiv.className = 'comment';
        commentDiv.textContent = `${currentUser}: ${commentText}`;
        commentsList.appendChild(commentDiv);
        commentInput.value = '';
      }
    });

    postDiv.appendChild(commentSection);

    postsList.appendChild(postDiv);
  }
});
