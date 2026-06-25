import TeamCardView from "./TeamCard.View";

const TeamCard = ({ mission, task }) => {
  return (
    <TeamCardView
      data={mission ? mission : task}
      entity={mission ? "mission" : "task"}
    />
  );
};

export default TeamCard;
