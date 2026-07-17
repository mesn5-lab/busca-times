const searchInput = document.getElementById('searchInput');
const searchButton = document.getElementById('searchButton');
const statusMessage = document.getElementById('statusMessage');
const teamCard = document.getElementById('teamCard');
const teamLogo = document.getElementById('teamLogo');
const teamName = document.getElementById('teamName');
const teamCountry = document.getElementById('teamCountry');
const teamFounded = document.getElementById('teamFounded');
const teamStadium = document.getElementById('teamStadium');
const teamCapacity = document.getElementById('teamCapacity');
const teamCity = document.getElementById('teamCity');

async function buscarTime() {
    const termoBusca = searchInput.value.trim();

    if(!termoBusca) {
        exibirStatus("Por favor, insira o nome de um time.");
        return;
    }

    exibirStatus("Buscando informações do time...");
    teamCard.style.opacity = "0.5";

    const url = `https://www.thesportsdb.com/api/v1/json/123/searchteams.php?t=${encodeURIComponent(termoBusca)}`;    

    try {
        const response = await fetch(url);

        if(!response.ok) {
            throw new Error(`Erro na resposta da rede.`);
        }

        const data = await response.json();

        if(!data.teams || data.teams.length === 0) {
            exibirStatus("Nenhum time encontrado com esse nome.");
            teamCard.style.opacity = "1";
            return;
        }

        const team = data.teams[0];

        teamLogo.src = team.strTeamBadge || "";
        teamName.textContent = team.strTeam || 'N/A';
        teamCountry.textContent = team.strCountry || 'N/A';
        teamFounded.textContent = team.intFormedYear || 'N/A';
        teamStadium.textContent = team.strStadium || 'N/A';
        teamCapacity.textContent = team.intStadiumCapacity || 'N/A';
        teamCity.textContent = team.strStadiumLocation || 'N/A';    

        if (team.intStadiumCapacity) {
            const capacidadeFormatada = Number(team.intStadiumCapacity).toLocaleString('pt-BR');
            teamCapacity.textContent = `${capacidadeFormatada} espectadores`;
        } else {
            teamCapacity.textContent = "Não informada";
        }

        esconderStatus();
        teamCard.style.opacity = "1";

    } catch (error) {
        console.error("Erro na requisição:", error);
        exibirStatus("Ops! Ocorreu um erro ao conectar com o servidor.");
        teamCard.style.opacity = "1";
    } 
}

function exibirStatus(mensagem) {
    statusMessage.textContent = mensagem;
    statusMessage.classList.remove("hidden");
}

function esconderStatus() {
    statusMessage.classList.add("hidden");
}

searchButton.addEventListener('click', buscarTime);
searchInput.addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        buscarTime();
    }
});