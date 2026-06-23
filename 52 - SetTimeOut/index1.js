let timeOutId;

function startTime()
{
    timeOutId = setTimeout(() => window.alert("Hello"), 3000)
}

function clearTime()
{
    clearTimeout(timeOutId);
}



