const mainDiv = document.getElementById("main-content");

async function getData() {
  try {
    if (!mainDiv) {
      console.error("main-content element not found");
      return;
    }

    const result = await fetch("https://fakestoreapi.com/products");
    const data = await result.json();
    console.log(data);

    data.forEach((element) => {
      const subDiv = document.createElement("div");
      subDiv.className = "card";

      subDiv.innerHTML = `
        <img src="${element.image}" alt="" />
        <h1>${element.title}</h1>
        <p>${element.description}</p>
        <p class="price">Rs ${element.price}</p>
      `;

      mainDiv.append(subDiv);
    });
  } catch (error) {
    console.error("Error fetching data:", error);
  }
}

getData();