type Person = {
  nom: string;
  age: number;
};
type Props = {
  personne: Person;
};
const Personne = ({ personne }: Props) => {
  return (
    <div>
      <h1>Nom: {personne.nom}</h1>
      <h2>Age: {personne.age}</h2>
    </div>
  );
};

export default Personne;
