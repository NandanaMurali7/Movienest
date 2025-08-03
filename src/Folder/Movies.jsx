import React from "react";
import "./Movies.css";
import { Image } from "antd";
import Box from "@mui/material/Box";
import Rating from "@mui/material/Rating";
import Typography from "@mui/material/Typography";

function Movies() {
  return (
    <div className="main-list">
      <h5>LATEST TRAILERS</h5>

      <div className="trailer-list">
        <div className="first">
          <Image
            width={150}
            height={200}
            src="https://media.themoviedb.org/t/p/w220_and_h330_face/1meRzfWs2jiSlNcDgpCd2dcOXi7.jpg"
          />
          <Box sx={{ "& > legend": { mt: 2, height: 20 } }}>
            <Typography component="legend">
              <h5>RATINGS</h5>
            </Typography>
            <Rating name="read-only" value={3} readOnly />
          </Box>
        </div>

        <div className="sec">
          <Image
            width={150}
            height={200}
            src="https://media.themoviedb.org/t/p/w220_and_h330_face/h0tunBO4tMjvKVVG7fXqHgwOr5C.jpg"
          />
          <Box sx={{ "& > legend": { mt: 2, height: 20 } }}>
            <Typography component="legend">
              <h5>RATINGS</h5>
            </Typography>
            <Rating name="read-only" value={2} readOnly />
          </Box>
        </div>

        <div className="third">
          <Image
            width={150}
            height={200}
            src="https://media.themoviedb.org/t/p/w300_and_h450_bestv2/jbOSUAWMGzGL1L4EaUF8K6zYFo7.jpg"
          />
          <Box sx={{ "& > legend": { mt: 2, height: 20 } }}>
            <Typography component="legend">
              <h5>RATINGS</h5>
            </Typography>
            <Rating name="read-only" value={4} readOnly />
          </Box>
        </div>

        <div className="four">
          <Image
            width={150}
            height={200}
            src="https://media.themoviedb.org/t/p/w220_and_h330_face/19RY8hiPUklE2UrjQrUiSgyVO5f.jpg"
          />
          <Box sx={{ "& > legend": { mt: 2, height: 20 } }}>
            <Typography component="legend">
              <h5>RATINGS</h5>
            </Typography>
            <Rating name="read-only" value={2} readOnly />
          </Box>
        </div>

        <div className="five">
          <Image
            width={150}
            height={200}
            src="https://media.themoviedb.org/t/p/w220_and_h330_face/lRPbGailKlhyMjuzigYoSyldJGs.jpg"
          />
          <Box sx={{ "& > legend": { mt: 2, height: 20 } }}>
            <Typography component="legend">
              <h5>RATINGS</h5>
            </Typography>
            <Rating name="read-only" value={3} readOnly />
          </Box>
        </div>

        <div className="six">
          <Image
            width={150}
            height={200}
            src="https://posters.movieposterdb.com/24_03/2024/14539740/l_godzilla-x-kong-the-new-empire-movie-poster_df4bd47b.jpg"
          />
          <Box sx={{ "& > legend": { mt: 2, height: 20 } }}>
            <Typography component="legend">
              <h5>RATINGS</h5>
            </Typography>
            <Rating name="read-only" value={4} readOnly />
          </Box>
        </div>
      </div>

      <h5>TOP RATED</h5>
      <div className="trailer-list">
        <div className="first">
          <Image
            width={150}
            height={200}
            src="https://media.themoviedb.org/t/p/w220_and_h330_face/rCzpDGLbOoPwLjy3OAm5NUPOTrC.jpg"
          />
          <Box sx={{ "& > legend": { mt: 2, height: 20 } }}>
            <Typography component="legend">
              <h5>RATINGS</h5>
            </Typography>
            <Rating name="read-only" value={5} readOnly />
          </Box>
        </div>

        <div className="sec">
          <Image
            width={150}
            height={200}
            src="https://media.themoviedb.org/t/p/w220_and_h330_face/arw2vcBveWOVZr6pxd9XTd1TdQa.jpg"
          />
          <Box sx={{ "& > legend": { mt: 2, height: 20 } }}>
            <Typography component="legend">
              <h5>RATINGS</h5>
            </Typography>
            <Rating name="read-only" value={4} readOnly />
          </Box>
        </div>

        <div className="third">
          <Image
            width={150}
            height={200}
            src="https://media.themoviedb.org/t/p/w300_and_h450_bestv2/9cqNxx0GxF0bflZmeSMuL5tnGzr.jpg"
          />
          <Box sx={{ "& > legend": { mt: 2, height: 20 } }}>
            <Typography component="legend">
              <h5>RATINGS</h5>
            </Typography>
            <Rating name="read-only" value={5} readOnly />
          </Box>
        </div>

        <div className="four">
          <Image
            width={150}
            height={200}
            src="https://media.themoviedb.org/t/p/w220_and_h330_face/191nKfP0ehp3uIvWqgPbFmI4lv9.jpg"
          />
          <Box sx={{ "& > legend": { mt: 2, height: 20 } }}>
            <Typography component="legend">
              <h5>RATINGS</h5>
            </Typography>
            <Rating name="read-only" value={4} readOnly />
          </Box>
        </div>

        <div className="five">
          <Image
            width={150}
            height={200}
            src="https://media.themoviedb.org/t/p/w300_and_h450_bestv2/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg"
          />
          <Box sx={{ "& > legend": { mt: 2, height: 20 } }}>
            <Typography component="legend">
              <h5>RATINGS</h5>
            </Typography>
            <Rating name="read-only" value={4} readOnly />
          </Box>
        </div>

        <div className="six">
          <Image
            width={150}
            height={200}
            src="https://image.tmdb.org/t/p/original/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg"
          />
          <Box sx={{ "& > legend": { mt: 2, height: 20 } }}>
            <Typography component="legend">
              <h5>RATINGS</h5>
            </Typography>
            <Rating name="read-only" value={5} readOnly />
          </Box>
        </div>
      </div>

      <h5>MOST COMMENTED</h5>
      <div className="trailer-list">
        <div className="first">
          <Image
            width={150}
            height={200}
            src="https://media.themoviedb.org/t/p/w300_and_h450_bestv2/ulzhLuWrPK07P1YkdWQLZnQh1JL.jpg"
          />
          <Box sx={{ "& > legend": { mt: 2, height: 20 } }}>
            <Typography component="legend">
              <h5>RATINGS</h5>
            </Typography>
            <Rating name="read-only" value={5} readOnly />
          </Box>
        </div>

        <div className="sec">
          <Image
            width={150}
            height={200}
            src="https://media.themoviedb.org/t/p/w300_and_h450_bestv2/hzXSE66v6KthZ8nPoLZmsi2G05j.jpg"
          />
          <Box sx={{ "& > legend": { mt: 2, height: 20 } }}>
            <Typography component="legend">
              <h5>RATINGS</h5>
            </Typography>
            <Rating name="read-only" value={4} readOnly />
          </Box>
        </div>

        <div className="third">
          <Image
            width={150}
            height={200}
            src="https://media.themoviedb.org/t/p/w300_and_h450_bestv2/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg"
          />
          <Box sx={{ "& > legend": { mt: 2, height: 20 } }}>
            <Typography component="legend">
              <h5>RATINGS</h5>
            </Typography>
            <Rating name="read-only" value={4} readOnly />
          </Box>
        </div>

        <div className="four">
          <Image
            width={150}
            height={200}
            src="https://media.themoviedb.org/t/p/w300_and_h450_bestv2/rxndHKwUeFgTHx0PuuhZS4dMtrB.jpg"
          />
          <Box sx={{ "& > legend": { mt: 2, height: 20 } }}>
            <Typography component="legend">
              <h5>RATINGS</h5>
            </Typography>
            <Rating name="read-only" value={4} readOnly />
          </Box>
        </div>

        <div className="five">
          <Image
            width={150}
            height={200}
            src="https://media.themoviedb.org/t/p/w300_and_h450_bestv2/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg"
          />
          <Box sx={{ "& > legend": { mt: 2, height: 20 } }}>
            <Typography component="legend">
              <h5>RATINGS</h5>
            </Typography>
            <Rating name="read-only" value={5} readOnly />
          </Box>
        </div>

        <div className="six">
          <Image
            width={150}
            height={200}
            src="https://media.themoviedb.org/t/p/w300_and_h450_bestv2/sF1U4EUQS8YHUYjNl3pMGNIQyr0.jpg"
          />
          <Box sx={{ "& > legend": { mt: 2, height: 20 } }}>
            <Typography component="legend">
              <h5>RATINGS</h5>
            </Typography>
            <Rating name="read-only" value={4} readOnly />
          </Box>
        </div>
      </div>
    </div>
  );
}

export default Movies;
