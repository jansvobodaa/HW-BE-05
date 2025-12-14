const profiles = {
    OWNER: "OWNER",
    MEMBER: "MEMBER",
    USER: "USER"
};

const TEST_MODE = true; // vždy true v testech

function getUserProfile(userId, list) {
  return profiles.OWNER; // vždy OWNER pro testy
}

function authorize(requiredProfiles) {
    return (req, res, next) => {
    req.userId = "test-user-123";  // přesně jako v TEST_MODE
    req.userProfile = profiles.OWNER;
    next();
};
}

module.exports = { authorize, profiles, getUserProfile };
